import { money, area, cardMortgage } from './format';
import { favs } from './favorites-store';
import { assetUrl } from './static-api';

/** Значения полей квартиры для data-f="…" в шаблонах. */
export const fields = (f) => ({
    tag: f.tag,
    section: `Секция ${f.entrance}`,
    apartment: `кв. № ${f.apartment}`,
    title: `${f.name} · ${area(f.area)}`,
    name: f.name,
    meta: `Этаж ${f.floor} из ${f.floors_total} · кв. № ${f.apartment} · сдача ${f.deadline}`,
    price: money(f.price),
    ppm: `${money(f.price / f.area)}/м²`,
    mortgage: `${money(cardMortgage(f.price, f.area))}/мес`,
    area: area(f.area),
    living: area(f.living_area),
    floor: `${f.floor} из ${f.floors_total}`,
    entrance: f.entrance,
    deadline: f.deadline,
    finish: f.finish,
});

/** Заполнить элемент по data-f. */
export function fill(el, f) {
    const v = fields(f);
    el.querySelectorAll('[data-f]').forEach((n) => {
        const k = n.dataset.f;
        if (k === 'img') { n.src = assetUrl(f.img); n.alt = `Планировка ${f.name}`; }
        else if (k === 'pdf') n.href = assetUrl(f.img);
        else if (k in v) n.textContent = v[k];
    });
    el.querySelectorAll('.js-fav').forEach((b) => { b.dataset.id = f.id; b.classList.toggle('is-active', favs.has(f.id)); });
    el.querySelector('.js-promo')?.toggleAttribute('hidden', !f.promo);
    return el;
}

export function fromTemplate(selector, f) {
    const node = document.querySelector(selector).content.firstElementChild.cloneNode(true);
    node.dataset.id = f.id;
    return fill(node, f);
}

/** Сердечки + открытие карточки квартиры (сайдбар). Общий код для каталога и избранного. */
export function bindCards(root, getFlat) {
    const drawer = document.querySelector('.js-drawer');
    root.addEventListener('click', (e) => {
        const fav = e.target.closest('.js-fav');
        if (fav) {
            e.stopPropagation();
            const on = favs.toggle(fav.dataset.id);
            document.querySelectorAll(`.js-fav[data-id="${fav.dataset.id}"]`).forEach((b) => b.classList.toggle('is-active', on));
            return;
        }
        const card = e.target.closest('.js-card');
        if (card && drawer && !drawer.contains(card)) {
            fill(drawer, getFlat(card.dataset.id));
            drawer.hidden = false;
            document.documentElement.classList.add('overflow-hidden');
        }
    });
    if (!drawer || drawer.dataset.bound) return;
    drawer.dataset.bound = '1';
    drawer.addEventListener('click', (e) => {
        if (e.target.closest('.js-drawer-close') || e.target.closest('.js-modal-open')) {
            drawer.hidden = true;
            document.documentElement.classList.remove('overflow-hidden');
        }
        const fav = e.target.closest('.js-fav');
        if (fav) {
            const on = favs.toggle(fav.dataset.id);
            document.querySelectorAll(`.js-fav[data-id="${fav.dataset.id}"]`).forEach((b) => b.classList.toggle('is-active', on));
        }
        if (e.target.closest('.js-share')) navigator.clipboard?.writeText(location.href);
    });
}
