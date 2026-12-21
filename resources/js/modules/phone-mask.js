/** Маска телефона +7 (___) ___-__-__ для полей .js-phone-mask */
export function initPhoneMask() {
    document.addEventListener('input', (e) => {
        const el = e.target;
        if (!el.classList?.contains('js-phone-mask')) return;
        let d = el.value.replace(/\D/g, '');
        if (d.startsWith('8')) d = '7' + d.slice(1);
        if (!d.startsWith('7')) d = '7' + d;
        d = d.slice(0, 11);
        const p = d.slice(1);
        let out = '+7';
        if (p.length) out += ` (${p.slice(0, 3)}`;
        if (p.length >= 3) out += ')';
        if (p.length > 3) out += ` ${p.slice(3, 6)}`;
        if (p.length > 6) out += `-${p.slice(6, 8)}`;
        if (p.length > 8) out += `-${p.slice(8, 10)}`;
        el.value = out;
    });
}
