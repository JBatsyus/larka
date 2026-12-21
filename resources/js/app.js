// Точки привязки — только классы js-*. Стили на них не вешаем, в Blade они стоят рядом с Tailwind-классами.
import { initHeader, initMenu, initModals } from './modules/ui';
import { initSliders } from './modules/slider';
import { initYard, initFlip, initTabs } from './modules/landing';
import { initCalc } from './modules/calc';
import { initPhoneMask } from './modules/phone-mask';
import { initFavCounter } from './modules/favorites-store';
import { initCatalog } from './modules/catalog';
import { initFavoritesPage } from './modules/favorites-page';

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMenu();
    initModals();
    initSliders();
    initYard();
    initFlip();
    initTabs();
    initCalc();
    initPhoneMask();
    initFavCounter();
    initCatalog();
    initFavoritesPage();
    document.querySelectorAll('.js-lead-form').forEach((form) => {
        form.addEventListener('submit', (e) => {
            if (form.getAttribute('action') !== '#') return;
            e.preventDefault();
            const btn = form.querySelector('[type=submit]');
            if (!btn) return;
            const label = btn.textContent;
            btn.textContent = 'Заявка принята';
            form.reset();
            setTimeout(() => { btn.textContent = label; }, 2500);
        });
    });
});
