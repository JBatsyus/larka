export const money = (n) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;
export const area = (n) => `${String(n).replace('.', ',')} м²`;
export const parseNum = (s) => parseFloat(String(s).replace(/\s/g, '').replace(',', '.')) || 0;
export const years = (n) => {
    const m10 = n % 10, m100 = n % 100;
    const w = m10 === 1 && m100 !== 11 ? 'год' : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? 'года' : 'лет';
    return `${n} ${w}`;
};
/** Аннуитетный платёж в месяц. */
export const annuity = (loan, ratePct, yearsN) => {
    const r = ratePct / 100 / 12, n = yearsN * 12;
    return r ? (loan * r) / (1 - (1 + r) ** -n) : loan / n;
};
/** Минимальный платёж по ипотеке для карточки каталога: ДВ-ипотека 2%, 20 лет. */
export const cardMortgage = (price, a) => {
    const pv = Math.max(Math.ceil(price * 0.201), price - (a < 60 ? 6e6 : 9e6));
    return annuity(price - pv, 2, 20);
};
