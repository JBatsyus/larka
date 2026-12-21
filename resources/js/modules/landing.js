/** Двор: точки и список зон. Бабл ставится так, чтобы хвостик выходил из выбранной цифры. */
export function initYard() {
    const root = document.querySelector('.js-yard');
    if (!root) return;
    const zones = JSON.parse(root.querySelector('.js-zones-data').textContent);
    const tip = root.querySelector('.js-zone-tip');
    const dots = root.querySelectorAll('.js-zone-dot');
    const items = root.querySelectorAll('.js-zone-item');

    const select = (n) => {
        const z = zones[n];
        dots.forEach((d) => d.classList.toggle('is-active', +d.dataset.zone === n));
        items.forEach((d) => d.classList.toggle('is-active', +d.dataset.zone === n));
        root.querySelector('.js-zone-tip-kicker').textContent = `Зона ${n + 1}`;
        root.querySelector('.js-zone-tip-title').textContent = z.title;
        root.querySelector('.js-zone-tip-text').textContent = z.text;
        // точки правее середины — бабл влево, хвостик справа
        const right = z.x > 60;
        tip.classList.toggle('bubble-tail-end', right);
        tip.style.left = right ? 'auto' : `calc(${z.x}% - 38px)`;
        tip.style.right = right ? `calc(${100 - z.x}% - 38px)` : 'auto';
        tip.style.top = `calc(${z.y}% - 28px)`;
    };
    dots.forEach((d) => {
        d.addEventListener('mouseenter', () => select(+d.dataset.zone));
        d.addEventListener('click', () => select(+d.dataset.zone));
    });
    items.forEach((d) => d.addEventListener('click', () => select(+d.dataset.zone)));
    select(0);
}

/** Карточки «Безопасность»: на десктопе переворот по наведению (CSS), на тач-экранах — по нажатию. */
export function initFlip() {
    document.querySelectorAll('.js-flip').forEach((card) => {
        card.addEventListener('click', () => card.querySelector('.flip-inner').classList.toggle('is-flipped'));
    });
}

/** Табы планировок и варианты внутри таба. */
export function initTabs() {
    document.querySelectorAll('.js-tabs').forEach((root) => {
        const tabs = root.querySelectorAll('.js-tab');
        const panels = root.querySelectorAll('.js-tab-panel');
        tabs.forEach((t) => t.addEventListener('click', () => {
            tabs.forEach((x) => x.classList.toggle('is-active', x === t));
            panels.forEach((p) => { p.hidden = p.dataset.tab !== t.dataset.tab; });
        }));
        panels.forEach((p) => {
            const btns = p.querySelectorAll('.js-variant');
            btns.forEach((b) => b.addEventListener('click', () => {
                btns.forEach((x) => x.classList.toggle('is-active', x === b));
                p.querySelectorAll('.js-variant-img').forEach((img) => img.classList.toggle('hidden', img.dataset.variant !== b.dataset.variant));
            }));
        });
    });
}
