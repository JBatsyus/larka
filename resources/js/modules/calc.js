import { money, parseNum, years, annuity } from './format';

/** Ипотечный калькулятор. Если сумма кредита превышает лимит программы — взнос поднимается и показывается пояснение. */
export function initCalc() {
    const root = document.querySelector('.js-calc');
    if (!root) return;
    const programs = JSON.parse(root.dataset.programs);
    const $ = (c) => root.querySelector(c);
    const price = $('.js-calc-price'), areaIn = $('.js-calc-area'), pv = $('.js-calc-pv'), term = $('.js-calc-term');
    let prog = programs[0];

    const calc = () => {
        const p = parseNum(price.value);
        // лимит: 6 млн для квартир до 60 м² по ДВ-ипотеке, иначе лимит программы
        const limit = prog.limit === 6000000 && parseNum(areaIn.value) > 60 ? 9000000 : prog.limit;
        const minByLimit = p > 0 ? Math.max(prog.min_pv, ((p - limit) / p) * 100) : prog.min_pv;
        pv.min = String(Math.ceil(minByLimit * 10) / 10);
        if (+pv.value < +pv.min) pv.value = pv.min;
        const pvSum = Math.round((p * +pv.value) / 100);
        const loan = Math.max(0, p - pvSum);
        const raised = minByLimit > prog.min_pv;

        $('.js-calc-limit').textContent = `лимит ${limit / 1e6} млн ₽`;
        $('.js-calc-pv-min').textContent = `от ${String(pv.min).replace('.', ',')}%`;
        $('.js-calc-pv-out').textContent = `${money(pvSum)} · ${String(pv.value).replace('.', ',')}%`;
        $('.js-calc-term-out').textContent = years(+term.value);
        $('.js-calc-sum').textContent = money(annuity(loan, prog.rate, +term.value));
        $('.js-calc-rate').textContent = `${prog.rate}%`;
        $('.js-calc-loan').textContent = money(loan);
        $('.js-calc-pv-sum').textContent = money(pvSum);
        $('.js-calc-until').textContent = prog.until;
        $('.js-calc-warn').hidden = !raised;
        if (raised) $('.js-calc-warn-text').textContent = `Взнос повышен до ${money(pvSum)}: лимит кредита по программе — ${limit / 1e6} млн ₽. Можно добавить материнский капитал.`;
        // заливка ползунков
        [pv, term].forEach((r) => {
            const k = ((r.value - r.min) / (r.max - r.min)) * 100;
            r.style.background = `linear-gradient(90deg, var(--color-sunset) ${k}%, var(--color-linen-deep) ${k}%)`;
        });
    };

    root.querySelectorAll('.js-calc-program').forEach((b) => b.addEventListener('click', () => {
        root.querySelectorAll('.js-calc-program').forEach((x) => x.classList.toggle('is-active', x === b));
        prog = programs[+b.dataset.program];
        calc();
    }));
    price.addEventListener('input', () => {
        const n = parseNum(price.value);
        price.value = n ? Math.round(n).toLocaleString('ru-RU') : '';
        calc();
    });
    [areaIn, pv, term].forEach((el) => el.addEventListener('input', calc));
    calc();
}
