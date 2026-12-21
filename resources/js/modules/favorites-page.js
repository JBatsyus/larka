import { favs } from './favorites-store';
import { fields, fromTemplate, bindCards } from './render';
import { loadFlats } from './static-api';

/** Страница «Избранное»: карточки и таблица сравнения (первая колонка закреплена). */
export function initFavoritesPage() {
    const root = document.querySelector('.js-favorites');
    if (!root) return;
    const grid = root.querySelector('.js-grid');
    const table = root.querySelector('.js-compare');
    const flats = new Map();

    async function load() {
        const ids = favs.all();
        root.querySelector('.js-fav-total').textContent = `${ids.length} кв.`;
        root.querySelector('.js-fav-input').value = ids.join(',');
        root.querySelector('.js-empty').classList.toggle('hidden', ids.length > 0);
        root.querySelector('.js-compare-wrap').hidden = ids.length < 2;
        if (!ids.length) { grid.replaceChildren(); return; }
        const p = new URLSearchParams();
        ids.forEach((id) => p.append('ids[]', id));
        const data = await loadFlats(root.dataset.endpoint, p);
        grid.replaceChildren(...data.items.map((f) => { flats.set(f.id, f); return fromTemplate('.js-card-tpl', f); }));
        const rows = [['Тип', 'name'], ['Площадь', 'area'], ['Жилая', 'living'], ['Этаж', 'floor'], ['Секция', 'entrance'], ['Сдача', 'deadline'], ['Цена', 'price'], ['За м²', 'ppm'], ['Ипотека от', 'mortgage']];
        table.innerHTML = rows.map(([label, k]) => `<tr class="border-b border-bark/10 last:border-0"><th class="sticky left-0 bg-white px-5 py-3.5 text-left font-semibold text-graphite">${label}</th>${data.items.map((f) => `<td class="px-5 py-3.5 font-bold">${fields(f)[k]}</td>`).join('')}</tr>`).join('');
    }

    root.querySelector('.js-fav-clear').addEventListener('click', () => favs.set([]));
    root.querySelector('.js-fav-share').addEventListener('click', async (e) => {
        const url = `${location.origin}${location.pathname}?fav=${favs.all().join(',')}`;
        if (navigator.share) navigator.share({ title: 'Подборка квартир', url }).catch(() => {});
        else { await navigator.clipboard?.writeText(url); e.currentTarget.lastChild.textContent = 'Ссылка скопирована'; }
    });
    document.addEventListener('favorites:change', load);
    bindCards(root, (id) => flats.get(id));
    load();
}
