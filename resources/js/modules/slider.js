/**
 * Простой слайдер с плавной сменой. Разметка:
 * .js-slider > .js-slide (картинки), .js-slider-prev/.js-slider-next, .js-slider-dot, .js-slider-count, .js-slider-caption
 * data-autoplay="мс" — автопрокрутка.
 */
export function initSliders() {
    document.querySelectorAll('.js-slider').forEach((root) => {
        const slides = [...root.querySelectorAll('.js-slide')];
        if (slides.length < 2) return;
        const dots = [...root.querySelectorAll('.js-slider-dot')];
        const count = root.querySelectorAll('.js-slider-count');
        const caption = root.querySelector('.js-slider-caption');
        const pad = (n) => String(n).padStart(2, '0');
        let i = 0;
        let timer;

        const go = (n) => {
            i = (n + slides.length) % slides.length;
            slides.forEach((s, k) => s.classList.toggle('opacity-0', k !== i));
            dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
            count.forEach((c) => { c.textContent = `${pad(i + 1)} / ${pad(slides.length)}`; });
            if (caption) caption.textContent = slides[i].dataset.caption || '';
        };
        const restart = () => {
            if (!root.dataset.autoplay) return;
            clearInterval(timer);
            timer = setInterval(() => go(i + 1), +root.dataset.autoplay);
        };

        root.querySelectorAll('.js-slider-prev').forEach((b) => b.addEventListener('click', () => { go(i - 1); restart(); }));
        root.querySelectorAll('.js-slider-next').forEach((b) => b.addEventListener('click', () => { go(i + 1); restart(); }));
        dots.forEach((d, k) => d.addEventListener('click', () => { go(k); restart(); }));

        // свайп на телефоне
        let x0 = null;
        root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
        root.addEventListener('touchend', (e) => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); }
            x0 = null;
        });
        restart();
    });
}
