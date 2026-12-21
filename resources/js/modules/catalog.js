import { fromTemplate, bindCards } from './render';
import { loadFlats } from './static-api';

/**
 * Каталог: фильтры → GET /api/flats (AJAX) → карточки из <template>.
 * Состояние фильтров дублируется в адресной строке, чтобы ссылкой можно было поделиться.
 */
export function initCatalog() {
    const root = document.querySelector('.js-catalog');
    if (!root) return;
    const form = root.querySelector('.js-filters');
    const grid = root.querySelector('.js-grid');
    const list = root.querySelector('.js-list');
    const listBody = root.querySelector('.js-list-body');
    const results = root.querySelector('.js-results');
    const more = root.querySelector('.js-more');
    const pagesEl = root.querySelector('.js-pages');
    const sort = root.querySelector('.js-sort');
    const flats = new Map();
    let page = 1;
    let view = 'grid';
    let ctrl;

    // восстановить фильтры из адреса
    const initial = new URLSearchParams(location.search);
    initial.forEach((v, k) => {
        const el = form.querySelector(`[name="${k}"][value="${CSS.escape(v)}"]`) || form.querySelector(`[name="${k}"]:not([type=checkbox])`);
        if (!el) return;
        if (el.type === 'checkbox') el.checked = true; else el.value = v;
    });
    if (initial.get('sort')) sort.value = initial.get('sort');

    const params = () => {
        const p = new URLSearchParams();
        new FormData(form).forEach((v, k) => { if (v !== '') p.append(k, v); });
        p.set('sort', sort.value);
        return p;
    };

    async function load(append = false) {
        page = append ? page + 1 : 1;
        const p = params();
        history.replaceState(null, '', `${location.pathname}?${p}`);
        p.set('page', page);
        ctrl?.abort();
        ctrl = new AbortController();
        results.classList.add('is-loading');
        try {
            const data = await loadFlats(root.dataset.endpoint, p, ctrl.signal);
            render(data, append);
        } catch (e) {
            if (e.name !== 'AbortError') console.error(e);
        } finally {
            results.classList.remove('is-loading');
        }
    }

    function render(data, append) {
        if (!append) { grid.replaceChildren(); listBody.replaceChildren(); }
        data.items.forEach((f) => {
            flats.set(f.id, f);
            grid.append(fromTemplate('.js-card-tpl', f));
            listBody.append(fromTemplate('.js-row-tpl', f));
        });
        root.querySelectorAll('.js-total').forEach((t) => { t.textContent = data.total; });
        root.querySelector('.js-empty').classList.toggle('hidden', data.total > 0);
        more.hidden = data.page >= data.pages;
        pagesEl.replaceChildren(...Array.from({ length: data.pages }, (_, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `js-page grid size-12 place-items-center rounded-full font-bold ${i + 1 === data.page ? 'bg-night text-white' : 'bg-white'}`;
            b.textContent = i + 1;
            b.dataset.page = i + 1;
            return b;
        }));
        pagesEl.hidden = data.pages < 2;
        renderChips();
    }

    // активные фильтры чипсами с крестиком
    function renderChips() {
        const box = root.querySelector('.js-active-filters');
        box.replaceChildren();
        let n = 0;
        form.querySelectorAll('input:checked').forEach((cb) => {
            n++;
            const chip = document.querySelector('.js-chip-tpl').content.firstElementChild.cloneNode(true);
            chip.querySelector('[data-f=text]').textContent = cb.name === 'sections[]' ? `Секция ${cb.value}` : (cb.value === '0' ? 'Студия' : `${cb.value}-комн.`);
            chip.addEventListener('click', () => { cb.checked = false; load(); });
            box.append(chip);
        });
        form.querySelectorAll('input[type=number]').forEach((i) => { if (i.value) n++; });
        root.querySelector('.js-filters-count').textContent = n ? ` · ${n}` : '';
    }

    // двойные ползунки ↔ поля «от/до»
    form.querySelectorAll('.js-range').forEach((r) => {
        const a = r.querySelector('.js-range-a'), b = r.querySelector('.js-range-b');
        const from = r.querySelector('.js-range-from'), to = r.querySelector('.js-range-to');
        const fill = r.querySelector('.js-range-fill');
        const min = +r.dataset.min, max = +r.dataset.max;
        const paint = () => {
            if (!fill) return;
            fill.style.left = `${((a.value - min) / (max - min)) * 100}%`;
            fill.style.right = `${100 - ((b.value - min) / (max - min)) * 100}%`;
        };
        if (a) {
            a.value = from.value || min; b.value = to.value || max; paint();
            [a, b].forEach((s) => s.addEventListener('input', () => {
                if (+a.value > +b.value) (s === a ? a : b).value = s === a ? b.value : a.value;
                from.value = +a.value > min ? a.value : '';
                to.value = +b.value < max ? b.value : '';
                paint();
            }));
            [from, to].forEach((i) => i.addEventListener('input', () => { a.value = from.value || min; b.value = to.value || max; paint(); }));
        }
    });

    let t;
    form.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => load(), 350); });
    form.addEventListener('reset', () => setTimeout(() => {
        form.querySelectorAll('.js-range').forEach((r) => r.querySelectorAll('.js-range-a, .js-range-b').forEach((s, k) => { s.value = k ? r.dataset.max : r.dataset.min; s.dispatchEvent(new Event('input')); }));
        load();
    }));
    sort.addEventListener('change', () => load());
    more.addEventListener('click', () => load(true));
    pagesEl.addEventListener('click', (e) => {
        const b = e.target.closest('.js-page');
        if (!b) return;
        page = +b.dataset.page - 1;
        grid.replaceChildren(); listBody.replaceChildren();
        load(true);
        results.scrollIntoView({ behavior: 'smooth' });
    });

    // вид: плитка / список
    root.querySelectorAll('.js-view').forEach((b) => b.addEventListener('click', () => {
        view = b.dataset.view;
        root.querySelectorAll('.js-view').forEach((x) => x.classList.toggle('is-active', x === b));
        grid.classList.toggle('hidden', view !== 'grid');
        list.classList.toggle('hidden', view !== 'list');
    }));

    // мобильный лист фильтров
    root.querySelector('.js-filters-open').addEventListener('click', () => { form.classList.add('is-open'); document.documentElement.classList.add('overflow-hidden'); });
    root.querySelectorAll('.js-filters-close').forEach((b) => b.addEventListener('click', () => { form.classList.remove('is-open'); document.documentElement.classList.remove('overflow-hidden'); }));

    bindCards(results, (id) => flats.get(id));
    load();
}
