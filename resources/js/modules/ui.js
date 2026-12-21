const lock = (on) => document.documentElement.classList.toggle('overflow-hidden', on);

/** Шапка на первом экране прозрачная; после прокрутки — светлая (класс is-scrolled). */
export function initHeader() {
    const header = document.querySelector('.js-header');
    if (!header || !header.hasAttribute('data-on-hero')) return;
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

/** Мобильное меню. */
export function initMenu() {
    const menu = document.querySelector('.js-menu');
    if (!menu) return;
    document.querySelectorAll('.js-menu-open').forEach((b) => b.addEventListener('click', () => { menu.hidden = false; lock(true); }));
    menu.querySelectorAll('.js-menu-close').forEach((b) => b.addEventListener('click', () => { menu.hidden = true; lock(false); }));
}

/** Попапы: .js-modal-open[data-modal=X] открывает .js-modal[data-modal=X]. */
export function initModals() {
    const close = (m) => { m.hidden = true; lock(false); };
    document.addEventListener('click', (e) => {
        const opener = e.target.closest('.js-modal-open');
        if (opener) {
            const m = document.querySelector(`.js-modal[data-modal="${opener.dataset.modal}"]`);
            if (!m) return;
            document.querySelector('.js-menu')?.setAttribute('hidden', '');
            m.hidden = false;
            lock(true);
            m.querySelector('input')?.focus();
            return;
        }
        const modal = e.target.closest('.js-modal');
        if (modal && (e.target === modal || e.target.closest('.js-modal-close'))) close(modal);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') document.querySelectorAll('.js-modal:not([hidden])').forEach(close);
    });
}
