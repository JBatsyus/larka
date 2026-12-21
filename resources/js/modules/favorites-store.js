/** Избранное в localStorage, без регистрации. Ссылка «Поделиться» передаёт id через ?fav=1,2,3 */
const KEY = 'kt-favorites';

export const favs = {
    all: () => JSON.parse(localStorage.getItem(KEY) || '[]'),
    has: (id) => favs.all().includes(String(id)),
    set(list) {
        localStorage.setItem(KEY, JSON.stringify([...new Set(list.map(String))]));
        document.dispatchEvent(new CustomEvent('favorites:change'));
    },
    toggle(id) {
        const list = favs.all();
        const i = list.indexOf(String(id));
        i >= 0 ? list.splice(i, 1) : list.push(String(id));
        favs.set(list);
        return i < 0;
    },
};

export function initFavCounter() {
    const shared = new URLSearchParams(location.search).get('fav');
    if (shared) favs.set([...favs.all(), ...shared.split(',')]);
    const update = () => {
        const n = favs.all().length;
        document.querySelectorAll('.js-fav-count').forEach((b) => { b.textContent = n; b.hidden = !n; });
    };
    update();
    document.addEventListener('favorites:change', update);
}
