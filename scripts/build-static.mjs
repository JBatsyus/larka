import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'docs');
const BASE = process.env.PAGES_BASE ?? '/larka';
const c = JSON.parse(fs.readFileSync(path.join(root, 'scripts/landing-data.json'), 'utf8'));
const flatsRaw = JSON.parse(fs.readFileSync(path.join(root, 'storage/app/flats.json'), 'utf8'));

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const href = (p) => {
    if (!p || p === '#' || /^(https?:|tel:|mailto:)/.test(p)) return p;
    if (p.startsWith('/#')) return `${BASE}/${p.slice(1)}`;
    if (p.startsWith('/')) return `${BASE}${p === '/' ? '/' : p}`;
    return p;
};
const img = (p) => href(p);
const pad = (n) => String(n).padStart(2, '0');

const iconSrc = fs.readFileSync(path.join(root, 'resources/views/components/icon.blade.php'), 'utf8');
const ICONS = {};
for (const m of iconSrc.matchAll(/'([^']+)'\s*=>\s*'((?:\\'|[^'])*)'/g)) ICONS[m[1]] = m[2];

function icon(name, size = 24, cls = '') {
    return `<svg class="shrink-0${cls ? ` ${cls}` : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

function svgFromBlade(file, attrs) {
    return fs.readFileSync(path.join(root, file), 'utf8').replace('{{ $attributes }}', attrs).replace(/\{\{\s*\$attributes[^}]*\}\}/g, attrs);
}
const logoFull = (cls) => svgFromBlade('resources/views/components/logo-full.blade.php', `class="${cls}"`);
const logoText = (cls) => svgFromBlade('resources/views/components/logo-text.blade.php', `class="${cls}"`);

function sectionHead(eyebrow, title, lead) {
    return `<div class="mb-7 grid gap-4 md:mb-9 xl:mb-14 xl:grid-cols-[1.1fr_.9fr] xl:items-end xl:gap-16">
    <div>
        <p class="eyebrow">${eyebrow}</p>
        <h2 class="h2">${title}</h2>
    </div>
    ${lead ? `<p class="lead !mt-0">${lead}</p>` : ''}
</div>`;
}

function form({ short = false, button = 'Отправить заявку', inputBg = 'bg-linen' } = {}) {
    const id = short ? 1 : 0;
    return `<form class="js-lead-form" method="post" action="#">
    <div class="grid gap-x-3.5${short ? '' : ' md:grid-cols-2'}">
        <div>
            <label class="label" for="f-name-${id}">Имя</label>
            <input id="f-name-${id}" name="name" class="input mb-[18px] ${inputBg}" placeholder="Как к вам обращаться">
        </div>
        <div>
            <label class="label" for="f-phone-${id}">Телефон</label>
            <input id="f-phone-${id}" name="phone" type="tel" class="js-phone-mask input mb-[18px] ${inputBg}" placeholder="+7 (___) ___-__-__" required>
        </div>
    </div>
    ${short ? '' : `<label class="label" for="f-topic">Интересует</label>
        <select id="f-topic" name="topic" class="input mb-[18px] appearance-none">
            <option>Консультация по проекту</option>
            <option>Подбор квартиры</option>
            <option>Ипотека</option>
            <option>Запись на просмотр</option>
        </select>
        <label class="label" for="f-comment">Комментарий</label>
        <input id="f-comment" name="comment" class="input mb-[18px]" placeholder="Коротко ваша задача">`}
    <label class="mb-6 mt-1.5 flex cursor-pointer items-start gap-3 text-sm text-graphite">
        <input type="checkbox" name="agree" value="1" class="peer sr-only" checked required>
        <span class="grid size-[22px] shrink-0 place-items-center rounded-[7px] border border-bark/20 bg-white text-transparent peer-checked:border-sunset peer-checked:bg-sunset peer-checked:text-white">${icon('check', 16)}</span>
        <span>Согласен на <a href="${href(c.consent_url)}" class="underline">обработку персональных данных</a>${short ? '' : ' и получение информации о проекте'}</span>
    </label>
    <button type="submit" class="btn btn-primary w-full md:w-full">${button}</button>
</form>`;
}

function header(onHero, page) {
    const menu = c.menu.map((item) => {
        const active = (page === 'catalog' && item.url === '/catalog/') ? ' text-sunset' : '';
        return `<a href="${href(item.url)}" class="text-base font-semibold hover:text-sunset${active}">${item.title}</a>`;
    }).join('\n                ');
    return `<header class="js-header group/h fixed inset-x-0 top-0 z-50 flex h-16 items-center border-b transition-colors md:h-[76px] xl:h-[88px]
    ${onHero ? 'is-on-hero border-white/20 text-white' : 'border-bark/10 bg-linen/95 text-night backdrop-blur'}
    [&.is-scrolled]:border-bark/10 [&.is-scrolled]:bg-linen/95 [&.is-scrolled]:text-night [&.is-scrolled]:backdrop-blur"
    ${onHero ? 'data-on-hero' : ''}>
    <div class="wrap flex items-center gap-3 xl:gap-10">
        <a href="${href('/')}" class="shrink-0" aria-label="Культура традиций — на главную">
            ${logoFull('h-8 w-auto md:h-8 xl:h-[46px]')}
        </a>
        <nav class="ml-auto hidden gap-9 xl:flex">
                ${menu}
        </nav>
        <a href="${href('/catalog/favorites/')}" class="relative ml-auto flex size-11 shrink-0 items-center justify-center gap-2 rounded-full border border-bark/10 bg-white text-[15px] font-semibold text-bark shadow-small md:h-11 md:w-auto md:px-4 xl:ml-0">
            ${icon('heart', 20, 'text-sunset')}
            <span class="hidden md:inline">Избранное</span>
            <b class="js-fav-count absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sunset px-1.5 text-[11px] text-white md:static md:h-6 md:min-w-6 md:text-[13px]" hidden>0</b>
        </a>
        <a href="${c.phone_href}" class="grid size-11 shrink-0 place-items-center rounded-full bg-sunset text-white xl:flex xl:size-auto xl:gap-2 xl:bg-transparent xl:text-[17px] xl:font-bold xl:text-current">
            ${icon('phone', 20)}
            <span class="hidden xl:inline">${c.phone}</span>
        </a>
        <button type="button" class="js-modal-open btn btn-primary btn-sm hidden xl:inline-flex" data-modal="consult">Получить консультацию</button>
        <button type="button" class="js-menu-open grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-current xl:hidden" aria-label="Меню">
            ${icon('menu', 22)}
        </button>
    </div>
</header>`;
}

function footer() {
    return `<footer class="bg-night pb-10 pt-16 text-white/75">
    <div class="wrap">
        <div class="grid grid-cols-2 gap-7 border-b border-white/10 pb-10 md:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1fr_1fr] xl:gap-10">
            <div class="col-span-2 md:col-span-3 xl:col-span-1">
                <a href="${href('/')}" class="inline-block text-white" aria-label="Культура традиций">${logoText('h-[46px] w-auto xl:h-[60px]')}</a>
                <p class="mt-5 max-w-[360px] text-[15px]">Жилой квартал в Индустриальном районе Хабаровска. Застройщик ГК «ДА! Девелопмент».</p>
            </div>
            <div>
                <h5 class="mb-4 text-[13px] font-bold uppercase tracking-[.12em] text-white">Разделы</h5>
                ${c.menu.map((item) => `<a href="${href(item.url)}" class="mb-2.5 block text-[15px] hover:text-white">${item.title}</a>`).join('\n                ')}
            </div>
            <div>
                <h5 class="mb-4 text-[13px] font-bold uppercase tracking-[.12em] text-white">Документы</h5>
                ${c.documents.map((d) => `<a href="${href(d.url)}" class="mb-2.5 flex items-center gap-2 text-[15px] hover:text-white">${icon('doc', 18)}${d.title}</a>`).join('\n                ')}
            </div>
            <div class="col-span-2 md:col-span-1">
                <h5 class="mb-4 text-[13px] font-bold uppercase tracking-[.12em] text-white">Контакты</h5>
                <a href="${c.phone_href}" class="mb-2.5 block text-xl font-bold text-white">${c.phone}</a>
                <p class="mb-2.5 text-[15px]">ул. Тургенева, 26А</p>
                <p class="text-[15px]">${c.site}</p>
            </div>
        </div>
        <div class="flex flex-col gap-2.5 pt-7 text-[13px] text-white/50 md:flex-row md:justify-between md:gap-10">
            <p class="max-w-[1300px] whitespace-pre-line">${esc(c.legal)}</p>
            <a href="${href(c.privacy_url)}" class="shrink-0 hover:text-white">Политика конфиденциальности</a>
        </div>
    </div>
</footer>`;
}

function menu() {
    return `<div class="js-menu fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-bark p-4 text-white md:p-8" hidden>
    <div class="flex h-12 items-center justify-between">
        ${logoFull('h-8 w-auto')}
        <button type="button" class="js-menu-close grid size-[52px] place-items-center rounded-full bg-white text-night" aria-label="Закрыть">${icon('close', 22)}</button>
    </div>
    <nav class="mt-10 flex flex-col">
        ${c.menu.map((item) => `<a href="${href(item.url)}" class="js-menu-close flex items-center justify-between border-b border-white/15 py-[18px] text-[26px] font-bold tracking-[-.02em]">${item.title}${icon('arrowR', 22)}</a>`).join('\n        ')}
        <a href="${href('/catalog/favorites/')}" class="flex items-center border-b border-white/15 py-[18px] text-[26px] font-bold tracking-[-.02em]">Избранное
            <b class="js-fav-count ml-2.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-sunset text-[13px]" hidden>0</b>
            ${icon('arrowR', 22, 'ml-auto')}</a>
    </nav>
    <div class="mt-auto flex flex-col gap-3 pt-8">
        <a href="${c.phone_href}" class="flex items-center gap-4 text-[30px] font-bold tracking-[-.03em]"><span class="grid size-[52px] place-items-center rounded-full bg-sunset">${icon('phone', 24)}</span>${c.phone}</a>
        <div class="flex flex-wrap gap-2.5">
            ${c.messengers.map((m) => `<a href="${href(m.url)}" class="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-white/10 pl-3.5 pr-[22px] text-sm font-bold">${icon(m.icon, 22)}${m.title}</a>`).join('\n            ')}
        </div>
        <button type="button" class="js-modal-open btn btn-primary" data-modal="consult">Получить консультацию</button>
    </div>
</div>`;
}

function modal() {
    return `<div class="js-modal fixed inset-0 z-[95] flex items-end justify-center bg-night/60 md:items-center" data-modal="consult" hidden>
    <div class="relative w-full rounded-t-[28px] bg-linen px-5 pb-8 pt-7 md:w-[600px] md:rounded-[36px] md:p-10 xl:w-[640px] xl:rounded-[44px] xl:p-12">
        <button type="button" class="js-modal-close absolute right-4 top-4 grid size-[52px] place-items-center rounded-full bg-white xl:right-5 xl:top-5" aria-label="Закрыть">${icon('close', 22)}</button>
        <p class="eyebrow">Консультация</p>
        <h3 class="h2 mb-3 xl:text-[40px]">Получить консультацию</h3>
        <p class="mb-7 text-graphite">Перезвоним в течение 15 минут в рабочее время.</p>
        ${form({ short: true, button: 'Жду звонка', inputBg: 'bg-white' })}
    </div>
</div>`;
}

function templates() {
    return `<template class="js-card-tpl">
    <article class="js-card group relative flex cursor-pointer flex-col rounded-[32px] bg-white p-[18px] shadow-soft transition-shadow hover:shadow-[0_0_0_3px_var(--color-sunset)]">
        <div class="flex items-center justify-between">
            <div class="flex gap-1.5">
                <span class="inline-flex h-[30px] items-center rounded-full bg-night px-3 text-[13px] font-bold text-white" data-f="tag"></span>
                <span class="inline-flex h-[30px] items-center rounded-full bg-linen px-3 text-[13px] font-bold" data-f="section"></span>
                <span class="js-promo inline-flex h-[30px] items-center rounded-full bg-sunset px-3 text-[13px] font-bold text-white" hidden>Акция</span>
            </div>
            <button type="button" class="js-fav grid size-10 place-items-center rounded-full bg-linen text-night [&.is-active]:bg-sunset [&.is-active]:text-white" aria-label="В избранное">${icon('heart', 18)}</button>
        </div>
        <div class="my-3.5 flex h-60 items-center justify-center xl:h-[260px]"><img data-f="img" alt="" loading="lazy" class="size-full object-contain"></div>
        <h4 class="text-xl font-bold tracking-[-.02em]" data-f="title"></h4>
        <div class="mt-1 text-sm text-graphite" data-f="meta"></div>
        <div class="mt-4 flex items-baseline justify-between border-t border-bark/10 pt-4">
            <strong class="text-2xl font-bold tracking-[-.02em]" data-f="price"></strong>
            <span class="text-[13px] text-graphite" data-f="ppm"></span>
        </div>
        <div class="mt-3 flex h-11 items-center justify-between rounded-full bg-linen pl-4 pr-1.5 text-sm">
            <span>Ипотека от <b data-f="mortgage"></b></span>
            <i class="grid size-[34px] place-items-center rounded-full bg-sunset text-white">${icon('arrowUR', 16)}</i>
        </div>
    </article>
</template>
<template class="js-row-tpl">
    <div class="js-card grid cursor-pointer grid-cols-[110px_1.1fr_.8fr_.8fr_1fr_1fr_1.3fr_1.3fr_60px] items-center gap-4 border-b border-bark/10 px-7 py-3.5 hover:bg-linen">
        <img data-f="img" alt="" loading="lazy" class="h-[70px] w-[90px] object-contain">
        <b data-f="name"></b><span data-f="area"></span><span data-f="floor"></span><span data-f="section"></span><span data-f="deadline"></span>
        <strong class="text-lg" data-f="price"></strong><span data-f="mortgage"></span>
        <button type="button" class="js-fav grid size-10 place-items-center rounded-full bg-linen [&.is-active]:bg-sunset [&.is-active]:text-white" aria-label="В избранное">${icon('heart', 18)}</button>
    </div>
</template>
<template class="js-chip-tpl">
    <button type="button" class="js-chip inline-flex h-[38px] items-center gap-1.5 rounded-full bg-linen-deep pl-3.5 pr-2.5 text-sm font-semibold"><span data-f="text"></span>${icon('close', 14)}</button>
</template>`;
}

function drawer() {
    return `<div class="js-drawer fixed inset-0 z-[90]" hidden>
    <div class="js-drawer-close absolute inset-0 bg-night/55"></div>
    <aside class="absolute inset-0 flex flex-col overflow-y-auto bg-linen md:left-auto md:w-[600px] md:rounded-l-[36px] xl:w-[720px]">
        <div class="sticky top-0 z-10 flex items-center justify-between border-b border-bark/10 bg-linen px-4 py-4 md:px-8 md:py-6">
            <span class="flex gap-1.5">
                <span class="inline-flex h-[30px] items-center rounded-full bg-night px-3 text-[13px] font-bold text-white" data-f="tag"></span>
                <span class="inline-flex h-[30px] items-center rounded-full bg-white px-3 text-[13px] font-bold" data-f="section"></span>
                <span class="hidden h-[30px] items-center rounded-full bg-white px-3 text-[13px] font-bold md:inline-flex" data-f="apartment"></span>
            </span>
            <span class="flex gap-2">
                <button type="button" class="js-fav grid size-11 place-items-center rounded-full bg-white xl:size-[52px] [&.is-active]:bg-sunset [&.is-active]:text-white" aria-label="В избранное">${icon('heart')}</button>
                <button type="button" class="js-share hidden size-11 place-items-center rounded-full bg-white md:grid xl:size-[52px]" aria-label="Поделиться">${icon('share')}</button>
                <button type="button" class="js-drawer-close grid size-11 place-items-center rounded-full bg-night text-white xl:size-[52px]" aria-label="Закрыть">${icon('close')}</button>
            </span>
        </div>
        <div class="flex-1 px-4 py-6 md:px-8 md:py-7">
            <h3 class="text-[32px] font-bold leading-[1.05] tracking-[-.03em] xl:text-[40px]" data-f="title"></h3>
            <div class="mt-5 flex h-[300px] items-center justify-center rounded-[32px] bg-white p-6 xl:h-[420px]"><img data-f="img" alt="" class="size-full object-contain"></div>
            <div class="my-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div><strong class="block text-[34px] font-bold leading-none tracking-[-.03em] xl:text-[40px]" data-f="price"></strong><small class="mt-1.5 block text-[15px] text-graphite"><span data-f="ppm"></span> за м² · 100% оплата, ипотека, рассрочка</small></div>
                <div class="bubble bubble-bark bubble-tail-end self-start md:self-auto"><span class="bubble__kicker">Ипотека от</span><span class="bubble__title" data-f="mortgage"></span></div>
            </div>
            <div class="grid rounded-[28px] bg-white px-6 py-2 md:grid-cols-2 md:gap-x-8">
                <div class="kv !text-[15px]"><span>Общая площадь</span><strong data-f="area"></strong></div>
                <div class="kv !text-[15px]"><span>Жилая</span><strong data-f="living"></strong></div>
                <div class="kv !text-[15px]"><span>Этаж</span><strong data-f="floor"></strong></div>
                <div class="kv !text-[15px]"><span>Секция</span><strong data-f="entrance"></strong></div>
                <div class="kv !text-[15px]"><span>Потолки</span><strong>2,8 м</strong></div>
                <div class="kv !text-[15px]"><span>Сдача</span><strong data-f="deadline"></strong></div>
                <div class="kv !text-[15px] border-0"><span>Отделка</span><strong data-f="finish"></strong></div>
                <div class="kv !text-[15px] border-0"><span>Планировка</span><a data-f="pdf" class="flex items-center gap-1.5 font-bold" download>PDF ${icon('download', 16)}</a></div>
            </div>
        </div>
        <div class="sticky bottom-0 grid gap-2.5 border-t border-bark/10 bg-white px-4 py-4 md:grid-cols-2 md:px-8 md:py-5">
            <button type="button" class="js-modal-open btn btn-primary md:w-full" data-modal="consult">Забронировать</button>
            <button type="button" class="js-modal-open btn btn-dark md:w-full" data-modal="consult">Получить консультацию</button>
        </div>
    </aside>
</div>`;
}

function range(name, label, min, max, step, noSlider = false) {
    return `<div class="js-range" data-min="${min}" data-max="${max}">
    <span class="mb-2.5 block text-sm font-semibold text-graphite">${label}</span>
    <div class="grid grid-cols-2 gap-1.5">
        <label class="flex h-[52px] items-center rounded-2xl bg-linen px-4 font-semibold"><small class="mr-1.5 font-medium text-graphite">от</small><input type="number" name="${name}_from" class="js-range-from w-full bg-transparent outline-none" placeholder="${min}" min="${min}" max="${max}" step="${step}"></label>
        <label class="flex h-[52px] items-center rounded-2xl bg-linen px-4 font-semibold"><small class="mr-1.5 font-medium text-graphite">до</small><input type="number" name="${name}_to" class="js-range-to w-full bg-transparent outline-none" placeholder="${max}" min="${min}" max="${max}" step="${step}"></label>
    </div>
    ${noSlider ? '' : `<div class="relative mt-1 h-5">
            <i class="absolute inset-x-0 top-2 h-1 rounded bg-linen-deep"></i>
            <i class="js-range-fill absolute top-2 h-1 rounded bg-sunset" style="left:0;right:0"></i>
            <input type="range" class="js-range-a range-thumb absolute inset-0 h-5 w-full" min="${min}" max="${max}" step="${step}" value="${min}" aria-label="${label}: от">
            <input type="range" class="js-range-b range-thumb absolute inset-0 h-5 w-full" min="${min}" max="${max}" step="${step}" value="${max}" aria-label="${label}: до">
        </div>`}
</div>`;
}

function landingContent() {
    const h = c.hero;
    const slides = c.architecture;
    const zones = c.zones;
    const plans = c.plans;
    const d = c.plans_default;
    const programs = c.mortgage;
    const dev = c.developer;
    return `
<section class="js-slider relative h-[760px] overflow-hidden text-white md:h-[1000px]" data-autoplay="6000">
    ${h.slides.map((src, i) => `<img src="${img(src)}" alt="" class="js-slide absolute inset-0 size-full object-cover transition-opacity duration-700${i > 0 ? ' opacity-0' : ''}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>`).join('\n    ')}
    <div class="absolute inset-0 bg-gradient-to-b from-night/35 to-night/75"></div>
    <div class="absolute right-8 top-[150px] hidden md:block xl:right-[max(80px,calc((100%-1600px)/2))] xl:top-[300px]">
        <div class="bubble bubble-tail-end max-w-[280px]">
            <span class="bubble__kicker">Старт продаж</span>
            <span class="bubble__title">Квартиры<br>от 7,5 млн ₽</span>
        </div>
    </div>
    <div class="wrap absolute inset-x-0 bottom-24 xl:bottom-[120px]">
        <div class="rounded-3xl bg-night/20 p-5 backdrop-blur-md md:max-w-[640px] md:p-8 xl:max-w-[700px] xl:rounded-[32px] xl:px-10 xl:pb-7 xl:pt-7">
            <p class="eyebrow tracking-[.06em] !text-white/85 md:tracking-[.14em]">Жилой квартал · Индустриальный район · Хабаровск</p>
            <h1 class="h1 -ml-[3px] xl:-ml-[7px]">Культура<br>Традиций</h1>
            <p class="lead !text-white/90 md:!text-[19px] xl:!text-[21px]">Современный жилой квартал в Индустриальном районе Хабаровска, созданный для полноценной жизни в городе.</p>
        </div>
        <div class="mt-5 flex flex-wrap gap-2 xl:mt-7 xl:gap-2.5">
            ${h.triggers.map((t) => `<span class="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-white/30 bg-white/15 px-3.5 text-sm font-semibold backdrop-blur xl:h-[46px] xl:px-5 xl:text-base">${icon(t.icon, 18)}${t.text}</span>`).join('\n            ')}
        </div>
        <div class="mt-6 flex flex-col gap-2.5 md:flex-row md:gap-3 xl:mt-9">
            <button type="button" class="js-modal-open btn btn-primary" data-modal="consult">Получить консультацию</button>
            <a href="#plans" class="btn btn-outline-light">Подобрать планировку</a>
        </div>
    </div>
    <div class="absolute inset-x-4 bottom-8 flex items-center justify-between gap-[18px] md:inset-x-8 xl:inset-x-auto xl:bottom-[120px] xl:right-[max(80px,calc((100%-1600px)/2))] xl:justify-end">
        <span class="js-slider-count text-base font-bold">01 / ${pad(h.slides.length)}</span>
        <div class="flex gap-1.5">
            ${h.slides.map((_, i) => `<button type="button" class="js-slider-dot h-[3px] w-11 rounded bg-white/35 [&.is-active]:bg-white ${i === 0 ? 'is-active' : ''}" aria-label="Слайд ${i + 1}"></button>`).join('\n            ')}
        </div>
        <button type="button" class="js-slider-prev round round-light hidden xl:grid" aria-label="Назад">${icon('arrowL', 22)}</button>
        <button type="button" class="js-slider-next round round-light hidden xl:grid" aria-label="Вперёд">${icon('arrowR', 22)}</button>
    </div>
</section>

<section id="about" class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        <div class="grid items-center gap-7 xl:grid-cols-2 xl:gap-20">
            <div>
                <p class="eyebrow">О проекте</p>
                <h2 class="h2 mb-7">Квартал добрых традиций</h2>
                <p class="mb-[18px] text-base leading-relaxed text-graphite xl:text-[19px]">«Культура традиций» продолжает идею комфортного квартала как среды, где повседневная жизнь складывается из приятных, тёплых и повторяющихся моментов.</p>
                <p class="text-base leading-relaxed text-graphite xl:text-[19px]">Здесь комфорт раскрывается не через набор характеристик, а через сценарии: переезд, прогулку, утро на террасе, вечер во дворе, встречу с соседями.</p>
            </div>
            <div class="relative h-[340px] overflow-hidden rounded-[28px] md:h-[520px] xl:h-[640px] xl:rounded-[44px]">
                <img src="${img('/images/renders/bird1.jpg')}" alt="Квартал с высоты" loading="lazy" class="size-full object-cover">
                <div class="bubble bubble-white bubble-tail-top absolute bottom-6 left-6 xl:bottom-8 xl:left-8">
                    <span class="bubble__kicker !text-sunset">Индустриальный район</span>
                    <span class="bubble__title">Весь квартал с высоты</span>
                </div>
            </div>
        </div>
        <div class="mt-7 grid grid-cols-2 gap-2.5 md:grid-cols-6 md:gap-3 xl:mt-16 xl:grid-cols-5 xl:gap-4">
            ${c.stats.map((s) => `<div class="card p-[18px] md:col-span-2 xl:col-span-1 xl:px-[26px] xl:py-7 [&:last-child]:col-span-2 md:[&:nth-child(4)]:col-span-3 md:[&:last-child]:col-span-3 xl:[&:nth-child(4)]:col-span-1 xl:[&:last-child]:col-span-1">
                    <div class="mb-3.5 grid size-10 place-items-center rounded-2xl bg-linen-deep text-bark xl:mb-[22px] xl:size-[52px]">${icon(s.icon)}</div>
                    <strong class="block text-[30px] font-bold leading-none tracking-[-.03em] md:text-4xl xl:text-[44px]">${s.value}</strong>
                    <span class="mt-2.5 block text-sm text-graphite xl:text-base">${s.label}</span>
                </div>`).join('\n            ')}
        </div>
    </div>
</section>

<section class="bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        ${sectionHead('Архитектура', 'Современные фасадные решения', 'Спокойная природная палитра, выразительные фасады и современные материалы. Кирпичная плитка и металлические панели создают ощущение основательности, а закрытая территория — приватности и безопасности.')}
        <div class="js-slider grid h-[420px] gap-4 md:h-[560px] xl:h-[720px] xl:grid-cols-[2fr_1fr]">
            <div class="relative overflow-hidden rounded-[28px] xl:rounded-[44px]">
                ${slides.map((s, i) => `<img src="${img(s.img)}" alt="${esc(s.caption)}" loading="lazy" class="js-slide absolute inset-0 size-full object-cover transition-opacity duration-500${i > 0 ? ' opacity-0' : ''}" data-caption="${esc(s.caption)}">`).join('\n                ')}
                <div class="absolute inset-x-4 bottom-4 flex items-center justify-between xl:inset-x-8 xl:bottom-8">
                    <span class="inline-flex h-11 items-center rounded-full bg-linen/95 px-5 text-[15px] font-bold"><span class="js-slider-caption">${slides[0].caption}</span>&nbsp;·&nbsp;<span class="js-slider-count">01 / ${pad(slides.length)}</span></span>
                    <span class="flex gap-2.5">
                        <button type="button" class="js-slider-prev round border-transparent bg-white/90" aria-label="Назад">${icon('arrowL', 22)}</button>
                        <button type="button" class="js-slider-next round round-fill" aria-label="Вперёд">${icon('arrowR', 22)}</button>
                    </span>
                </div>
            </div>
            <div class="hidden grid-rows-2 gap-4 xl:grid">
                <img src="${img(slides[1].img)}" alt="" loading="lazy" class="size-full min-h-0 rounded-[32px] object-cover">
                <img src="${img(slides[2].img)}" alt="" loading="lazy" class="size-full min-h-0 rounded-[32px] object-cover">
            </div>
        </div>
    </div>
</section>

<section class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        <div class="mb-7 grid gap-4 md:mb-9 xl:mb-14 xl:grid-cols-[1.1fr_.9fr] xl:gap-16">
            <div>
                <p class="eyebrow">Инфраструктура</p>
                <h2 class="h2">Удобное местоположение</h2>
                <div class="mt-5 flex flex-wrap gap-2 xl:mt-7 xl:gap-2.5">
                    ${c.infra_tags.map((t) => `<span class="tag">${icon(t.icon, 20)}${t.text}</span>`).join('')}
                </div>
            </div>
            <p class="lead !mt-0">«Культура традиций» расположена в Индустриальном районе Хабаровска — в локации с развитой городской инфраструктурой и удобной транспортной доступностью. Территория продолжает развиваться: появляются новые социальные объекты и расширяются возможности района.</p>
        </div>
        <div class="relative">
            <div class="relative h-[460px] overflow-hidden rounded-[28px] bg-clay md:h-[620px] xl:h-[720px] xl:rounded-[44px]">
                <img src="${img('/images/map/map_obj.png')}" alt="Карта района" loading="lazy" class="size-full object-cover">
                <span class="absolute left-[46%] top-[44%] h-[78px] w-[110px] rounded-[10px] border-[3px] border-sunset bg-sunset/25"></span>
                <div class="bubble absolute left-[calc(46%-8px)] top-[calc(44%-96px)] hidden !px-[18px] !py-3 xl:block">
                    <span class="bubble__kicker">Краснореченская, 118</span>
                    <span class="bubble__title !text-lg">Культура Традиций</span>
                </div>
                ${c.poi.map((p) => `<span class="absolute grid size-7 place-items-center rounded-full bg-night text-xs font-bold text-white shadow-[0_6px_14px_rgb(43_43_43/.25)] xl:size-9 xl:text-sm" style="left: ${p.x}%; top: ${p.y}%">${p.n}</span>`).join('\n                ')}
                <span class="absolute left-[52%] top-[60%] flex h-7 items-center gap-1.5 rounded-full bg-sunset px-3 text-[13px] font-bold text-white xl:h-[34px]">${icon('bus', 16)}Судоверфь</span>
            </div>
            <div class="mt-3 rounded-3xl bg-white p-[18px] shadow-filter xl:absolute xl:inset-y-7 xl:right-7 xl:mt-0 xl:w-[400px] xl:overflow-y-auto xl:rounded-[32px] xl:bg-white/95 xl:p-6 xl:pb-4">
                <h4 class="eyebrow !mb-3 tracking-[.12em]">Рядом с домом</h4>
                ${c.poi.map((p) => `<div class="grid grid-cols-[30px_1fr] items-center gap-3 border-b border-bark/10 py-[5px] text-[15px] last:border-0">
                        <b class="grid size-[30px] place-items-center rounded-full bg-night text-[13px] text-white">${p.n}</b>
                        <span>${p.title}${p.addr ? `<small class="block text-[13px] text-graphite">${p.addr}</small>` : ''}</span>
                    </div>`).join('\n                ')}
            </div>
        </div>
        <div class="mt-10 flex justify-center"><a href="${href('/catalog/')}" class="btn btn-primary">Выбрать квартиру</a></div>
    </div>
</section>

<section class="js-yard bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        ${sectionHead('Благоустройство', 'Ваш функциональный двор', 'Наведите на цифру, чтобы узнать, что находится в каждой зоне двора.')}
        <div class="relative h-[420px] overflow-hidden rounded-[28px] md:h-[560px] xl:h-[820px] xl:rounded-[44px]">
            <img src="${img('/images/renders/bird2.jpg')}" alt="Двор сверху" loading="lazy" class="size-full object-cover">
            ${zones.map((z, i) => `<button type="button" class="js-zone-dot absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-night shadow-[0_0_0_5px_rgb(255_255_255/.35)] transition-colors xl:size-12 xl:text-[17px] xl:shadow-[0_0_0_8px_rgb(255_255_255/.35)] [&.is-active]:bg-sunset [&.is-active]:text-white [&.is-active]:shadow-[0_0_0_8px_rgb(244_109_79/.35)] ${i === 0 ? 'is-active' : ''}"
                    style="left: ${z.x}%; top: ${z.y}%" data-zone="${i}">${i + 1}</button>`).join('\n            ')}
            <div class="js-zone-tip bubble bubble-white pointer-events-none absolute hidden max-w-[340px] md:block" style="left: calc(${zones[0].x}% - 24px); top: calc(${zones[0].y}% - 28px); transform: translateY(-100%)">
                <span class="js-zone-tip-kicker bubble__kicker !text-sunset">Зона 1</span>
                <span class="js-zone-tip-title bubble__title !text-xl">${zones[0].title}</span>
                <span class="js-zone-tip-text bubble__text">${zones[0].text}</span>
            </div>
        </div>
        <div class="mt-5 grid gap-2 md:grid-cols-2 md:gap-2.5 xl:grid-cols-4 xl:gap-3.5">
            ${zones.map((z, i) => `<div class="js-zone-item grid cursor-pointer grid-cols-[auto_1fr] items-start gap-4 rounded-[20px] bg-white p-4 shadow-small transition-shadow xl:rounded-[26px] xl:p-[22px] [&.is-active]:ring-2 [&.is-active]:ring-sunset" data-zone="${i}">
                    <span class="grid size-12 place-items-center rounded-2xl bg-linen-deep text-bark">${icon(z.icon)}</span>
                    <div><b class="block text-[17px] leading-tight">${i + 1} · ${z.title}</b><span class="mt-1.5 block text-sm leading-snug text-graphite">${z.text}</span></div>
                </div>`).join('\n            ')}
        </div>
    </div>
    <script type="application/json" class="js-zones-data">${JSON.stringify(zones)}</script>
</section>

<section class="bg-bark py-16 text-white md:py-[88px] xl:py-[120px]">
    <div class="wrap js-slider grid gap-4 xl:h-[640px] xl:grid-cols-[420px_1fr_1fr]">
        <div class="flex flex-col justify-between xl:py-2">
            <div>
                <p class="eyebrow">Крыша и добрососедство</p>
                <h2 class="h2">Территория общих традиций</h2>
                <p class="lead !text-white/80">Эксплуатируемая кровля объединяет жителей: место для отдыха, встреч и спокойных вечеров. Подняться сюда можно прямо на лифте, а виды на город делают это пространство особенным.</p>
                <div class="mt-5 flex flex-wrap gap-2 xl:mt-7"><span class="tag">${icon('elevator', 20)}Подъём на лифте</span><span class="tag">${icon('tree', 20)}Террасы и зелень</span></div>
            </div>
            <div class="mt-6 flex items-center gap-3">
                <button type="button" class="js-slider-prev round round-light" aria-label="Назад">${icon('arrowL', 22)}</button>
                <button type="button" class="js-slider-next round border-sunset bg-sunset text-white" aria-label="Вперёд">${icon('arrowR', 22)}</button>
                <span class="js-slider-count ml-2 font-bold">01 / ${pad(c.roof.length)}</span>
            </div>
        </div>
        <div class="relative h-[420px] overflow-hidden rounded-[28px] md:h-[520px] xl:col-span-2 xl:h-auto xl:rounded-[36px]">
            ${c.roof.map((src, i) => `<img src="${img(src)}" alt="Кровля" loading="lazy" class="js-slide absolute inset-0 size-full object-cover transition-opacity duration-500${i > 0 ? ' opacity-0' : ''}">`).join('\n            ')}
        </div>
    </div>
</section>

<section class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap grid items-center gap-7 xl:grid-cols-[1.25fr_1fr] xl:gap-16">
        <div class="grid grid-cols-2 grid-rows-[240px_150px] gap-2.5 md:grid-rows-[380px_220px] xl:grid-rows-[380px_240px] xl:gap-4">
            <img src="${img('/images/renders/park1.jpg')}" alt="Въезд в паркинг" loading="lazy" class="col-span-2 size-full rounded-[22px] object-cover xl:rounded-[32px]">
            <img src="${img('/images/renders/park3.jpg')}" alt="" loading="lazy" class="size-full rounded-[22px] object-cover xl:rounded-[32px]">
            <img src="${img('/images/renders/park2.jpg')}" alt="" loading="lazy" class="size-full rounded-[22px] object-cover xl:rounded-[32px]">
        </div>
        <div>
            <p class="eyebrow">Паркинг</p>
            <h2 class="h2">Для вашего автомобиля</h2>
            <p class="lead">Забудьте о поиске места во дворе. Подземный паркинг с автоматической системой въезда и отапливаемыми въездами-выездами. Есть места с зарядными станциями для электромобилей.</p>
            <div class="mt-5 grid grid-cols-2 gap-2 md:gap-2.5 xl:mt-9 xl:gap-3">
                ${c.parking_facts.map((f) => `<div class="card !rounded-[20px] p-4 xl:!rounded-3xl xl:p-[22px]">
                        <strong class="block text-2xl font-bold leading-tight tracking-[-.03em] xl:text-[34px]">${f.value}</strong>
                        <span class="mt-2 flex items-center gap-2 text-[13px] text-graphite xl:text-[15px]">${icon(f.icon, 18)}${f.text}</span>
                    </div>`).join('\n                ')}
            </div>
        </div>
    </div>
</section>

<section id="advantages" class="bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        ${sectionHead('Преимущества', 'Безопасность и инновации', 'Всё, что делает жизнь в квартале спокойной и удобной — с первого дня.')}
        <div class="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3 xl:gap-4">
            ${c.advantages.map((a, i) => {
                const face = { accent: 'bg-sunset text-white', dark: 'bg-night text-white', white: 'bg-white text-night shadow-soft' }[a.style];
                const ic = a.style === 'white' ? 'bg-linen text-bark' : 'bg-white/20 text-white';
                const shape = i % 2 ? 'rounded-[24px_24px_6px_24px] xl:rounded-[32px_32px_6px_32px]' : 'rounded-[24px_24px_24px_6px] xl:rounded-[32px_32px_32px_6px]';
                return `<button type="button" class="js-flip flip-scene group h-[150px] text-left md:h-[180px] xl:h-[220px]" aria-label="${esc(a.title)}">
                    <span class="flip-inner relative block size-full xl:group-hover:flip-on [&.is-flipped]:flip-on">
                        <span class="flip-face absolute inset-0 flex flex-col justify-between p-[18px] xl:p-7 ${face} ${shape}">
                            <span class="grid size-12 place-items-center rounded-2xl xl:size-16 xl:rounded-[20px] ${ic}">${icon(a.icon, 30)}</span>
                            <b class="text-base leading-tight tracking-[-.02em] xl:text-[22px]">${a.title}</b>
                        </span>
                        <span class="flip-face flip-back absolute inset-0 flex flex-col justify-center gap-2 p-[18px] xl:p-7 ${face} ${shape}">
                            <b class="text-[15px] leading-tight xl:text-lg">${a.title}</b>
                            <span class="text-[13px] leading-snug opacity-90 xl:text-base">${a.text}</span>
                        </span>
                    </span>
                </button>`;
            }).join('\n            ')}
        </div>
    </div>
</section>

<section class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        ${sectionHead('Генплан', 'Пространство для жизни', 'Секции со свободными квартирами подсвечены. Нажмите на секцию — откроются её планировки.')}
        <div class="relative h-[440px] overflow-hidden rounded-[28px] md:h-[580px] xl:h-[880px] xl:rounded-[44px]">
            <picture>
                <source media="(min-width: 768px)" srcset="${img('/images/renders/gp_yard_clean.jpg')}">
                <img src="${img('/images/renders/gp_yard_clean_m.jpg')}" alt="Генплан квартала" loading="lazy" class="size-full object-cover">
            </picture>
            <picture>
                <source media="(min-width: 768px)" srcset="${img('/images/renders/gp_overlay_full.png')}">
                <img src="${img('/images/renders/gp_overlay_m.png')}" alt="" loading="lazy" class="absolute inset-0 size-full object-cover">
            </picture>
            <div class="bubble bubble-white absolute left-[52%] top-[5%] hidden !px-5 !py-3.5 xl:block">
                <span class="bubble__kicker !text-sunset">Секция 6 · 25 этажей</span>
                <span class="bubble__title !text-xl">48 квартир от 7,5 млн ₽</span>
            </div>
            <div class="absolute bottom-3 left-3 flex flex-col gap-1.5 md:bottom-5 md:left-5 md:flex-row xl:bottom-8 xl:left-8 xl:gap-2.5">
                <span class="inline-flex h-[34px] items-center gap-2 rounded-full bg-white/95 px-[18px] text-[13px] font-semibold xl:h-11 xl:text-[15px]"><i class="size-3.5 rounded bg-sunset"></i>Есть свободные квартиры</span>
                <span class="inline-flex h-[34px] items-center gap-2 rounded-full bg-white/95 px-[18px] text-[13px] font-semibold xl:h-11 xl:text-[15px]"><i class="size-3.5 rounded bg-night"></i>Всё продано</span>
            </div>
            <a href="${href('/catalog/')}" class="btn btn-primary absolute bottom-5 right-5 hidden md:inline-flex xl:bottom-8 xl:right-8">Выбрать секцию</a>
        </div>
        <a href="${href('/catalog/')}" class="btn btn-primary mt-4 md:hidden">Выбрать секцию</a>
    </div>
</section>

<section id="plans" class="js-tabs bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        ${sectionHead('Планировки', 'Выберите свою историю', 'Высота потолков — 2,8 м. Дом для каждого сценария жизни.')}
        <div class="no-scrollbar -mx-4 mb-3.5 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:mb-6 md:flex-wrap md:gap-2 md:px-0">
            ${plans.map((p, i) => `<button type="button" class="js-tab pill ${i === d ? 'is-active' : ''}" data-tab="${i}">${p.tab}</button>`).join('\n            ')}
        </div>
        ${plans.map((p, i) => `<div class="js-tab-panel grid gap-3 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr] xl:gap-4" data-tab="${i}" ${i !== d ? 'hidden' : ''}>
                <div class="relative h-[343px] overflow-hidden rounded-[28px] bg-white md:h-auto md:min-h-[460px] xl:h-[660px] xl:rounded-[40px]">
                    ${p.variants.map((src, v) => `<img src="${img(src)}" alt="Планировка ${p.type}, вариант ${v + 1}" loading="lazy" class="js-variant-img absolute inset-0 size-full object-contain p-6 xl:p-12${v > 0 ? ' hidden' : ''}" data-variant="${v}">`).join('\n                    ')}
                    ${p.variants.length > 1 ? `<div class="absolute bottom-4 left-4 flex gap-2 xl:bottom-6 xl:left-6">
                            ${p.variants.map((_, v) => `<button type="button" class="js-variant inline-flex h-10 items-center rounded-full bg-linen px-4 text-sm font-bold [&.is-active]:bg-night [&.is-active]:text-white ${v === 0 ? 'is-active' : ''}" data-variant="${v}">Вариант ${v + 1}</button>`).join('\n                            ')}
                        </div>` : ''}
                </div>
                <div class="flex flex-col rounded-[28px] bg-white p-6 shadow-soft xl:rounded-[40px] xl:p-11">
                    <p class="eyebrow">${p.type}</p>
                    <h3 class="h2 xl:!text-[44px]">${p.area}</h3>
                    <p class="mt-4 text-graphite xl:text-lg">${p.text}</p>
                    <div class="mt-6">
                        <div class="kv"><span>Комнатность</span><strong>${p.rooms}</strong></div>
                        <div class="kv"><span>Высота потолков</span><strong>2,8 м</strong></div>
                        <div class="kv"><span>Этажи</span><strong>${p.floors}</strong></div>
                        <div class="kv"><span>Отделка</span><strong>Черновая</strong></div>
                        <div class="kv"><span>Стоимость</span><strong>${p.price}</strong></div>
                    </div>
                    <div class="mt-auto flex flex-col gap-3 pt-7 xl:flex-row xl:flex-wrap">
                        <a href="${href('/catalog/')}?rooms[]=${i}" class="btn btn-outline">${p.count}</a>
                        <a href="#" class="btn btn-dark h-16 justify-between gap-[18px] pl-7 pr-2.5" target="_blank" rel="noopener">Квартирограмма<span class="grid size-[46px] place-items-center rounded-full bg-sunset">${icon('arrowUR', 20)}</span></a>
                    </div>
                </div>
            </div>`).join('\n        ')}
    </div>
</section>

<section id="calc" class="js-calc py-16 md:py-[88px] xl:py-[120px]" data-programs='${JSON.stringify(programs)}'>
    <div class="wrap">
        ${sectionHead('Ипотека', 'Удобный расчёт', 'Узнайте ежемесячный платёж за несколько секунд.')}
        <div class="no-scrollbar -mx-4 mb-3.5 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:mb-6 md:gap-2 md:px-0">
            ${programs.map((p, i) => `<button type="button" class="js-calc-program pill ${i === 0 ? 'is-active' : ''}" data-program="${i}">${p.title}</button>`).join('\n            ')}
        </div>
        <div class="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
            <div class="rounded-[28px] bg-white p-6 shadow-soft xl:rounded-[40px] xl:p-11">
                <div class="mb-7 flex items-center gap-[18px] rounded-3xl bg-linen p-3.5">
                    <img src="${img('/images/plans/2E_40_96.png')}" alt="" class="size-[76px] shrink-0 rounded-2xl bg-white object-cover">
                    <div><span class="block text-sm text-graphite">Квартира из каталога</span><b class="my-0.5 block text-lg">Евро-2 · 40,96 м² · секция 3</b><span class="block text-sm text-graphite">8 192 000 ₽</span></div>
                    <a href="${href('/catalog/')}" class="btn btn-outline btn-sm ml-auto hidden md:inline-flex">Сменить</a>
                </div>
                <div class="grid gap-x-3.5 md:grid-cols-2">
                    <label class="mb-[30px] block"><span class="label">Стоимость квартиры, ₽</span>
                        <input type="text" inputmode="numeric" class="js-calc-price input font-semibold" value="8 192 000"></label>
                    <label class="mb-[30px] block"><span class="label">Площадь, м²</span>
                        <span class="input"><input type="text" inputmode="decimal" class="js-calc-area w-full bg-transparent font-semibold outline-none" value="40,96"><span class="js-calc-limit shrink-0 text-sm font-medium text-graphite">лимит 6 млн ₽</span></span></label>
                </div>
                <div class="mb-[30px]">
                    <div class="mb-3 flex items-baseline justify-between"><span class="text-[15px] font-semibold text-graphite">Первоначальный взнос</span><b class="js-calc-pv-out text-[17px] tracking-[-.02em] xl:text-[22px]">—</b></div>
                    <input type="range" class="js-calc-pv w-full accent-sunset" min="20.1" max="99" step="0.1" value="26.8">
                    <div class="mt-1.5 flex justify-between text-[13px] text-graphite"><span class="js-calc-pv-min">от 20,1%</span><span>99%</span></div>
                    <div class="js-calc-warn mt-3.5 flex items-start gap-3 rounded-[18px] bg-sunset/10 px-4 py-3.5 text-sm leading-snug text-bark" hidden>
                        ${icon('shield', 20, 'text-sunset')}<span class="js-calc-warn-text"></span>
                    </div>
                </div>
                <div>
                    <div class="mb-3 flex items-baseline justify-between"><span class="text-[15px] font-semibold text-graphite">Срок кредита</span><b class="js-calc-term-out text-[17px] tracking-[-.02em] xl:text-[22px]">20 лет</b></div>
                    <input type="range" class="js-calc-term w-full accent-sunset" min="1" max="30" step="1" value="20">
                    <div class="mt-1.5 flex justify-between text-[13px] text-graphite"><span>1 год</span><span>30 лет</span></div>
                </div>
            </div>
            <div class="flex flex-col rounded-[28px] bg-bark p-6 text-white xl:rounded-[40px] xl:p-11">
                <p class="eyebrow !text-white/80">Платёж в месяц</p>
                <div class="js-calc-sum text-[52px] font-bold leading-none tracking-[-.04em] md:text-[64px] xl:text-[80px]">—</div>
                <div class="mt-8 mb-7 [&>div]:flex [&>div]:justify-between [&>div]:border-b [&>div]:border-white/20 [&>div]:py-3.5">
                    <div><span>Ставка</span><strong class="js-calc-rate">—</strong></div>
                    <div><span>Сумма кредита</span><strong class="js-calc-loan">—</strong></div>
                    <div><span>Первоначальный взнос</span><strong class="js-calc-pv-sum">—</strong></div>
                    <div><span>Программа действует</span><strong class="js-calc-until">—</strong></div>
                </div>
                <button type="button" class="js-modal-open btn btn-primary mt-auto" data-modal="consult">Получить консультацию</button>
            </div>
        </div>
        <p class="mt-5 text-sm text-graphite">Расчёт предварительный и не является предложением банка. Окончательные условия, ПСК и возможность выдачи уточняются в банке. Без учёта страховки и дополнительных расходов.</p>
    </div>
</section>

<section class="bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        <p class="eyebrow">Застройщик</p>
        <h2 class="h2 mb-7 md:mb-9 xl:mb-14">О застройщике</h2>
        <div class="group/dev flex flex-col gap-2.5 md:grid md:grid-cols-3 md:gap-3 xl:flex xl:h-[560px] xl:flex-row xl:gap-4">
            <div class="flex flex-col justify-between gap-7 rounded-[28px] bg-night p-7 text-white transition-all duration-500 md:col-span-3 xl:min-w-0 xl:flex-[2.2] xl:rounded-[44px] xl:p-12 xl:group-has-[.js-dev-card:hover]/dev:flex-1">
                <div class="text-[46px] font-bold leading-[.9] tracking-[-.05em] md:text-7xl xl:text-8xl">${dev.title}<br><em class="not-italic text-sunset">${dev.subtitle}</em></div>
                <div>
                    <p class="mb-[18px] text-[15px] font-bold uppercase tracking-[.14em] text-sunset">${dev.claim}</p>
                    <p class="text-white/80 xl:text-lg">${dev.text}</p>
                </div>
            </div>
            ${dev.projects.map((p) => `<div class="js-dev-card group/card relative flex h-[220px] min-w-0 flex-col justify-end overflow-hidden rounded-[22px] p-5 text-linen transition-all duration-500 md:h-[260px] xl:h-auto xl:flex-1 xl:rounded-[32px] xl:p-7 xl:hover:flex-[2.2]">
                    <img src="${img(p.img)}" alt="${esc(p.title)}" loading="lazy" class="absolute inset-0 size-full object-cover">
                    <i class="absolute inset-0 bg-gradient-to-b from-night/0 from-35% to-night/85"></i>
                    <b class="relative text-[17px] leading-tight xl:text-[22px]">${p.title}</b>
                    <span class="relative mt-1 text-sm">${p.type}</span>
                    <span class="relative mt-2 max-w-[360px] text-sm leading-snug opacity-90 xl:mt-0 xl:max-h-0 xl:opacity-0 xl:transition-all xl:duration-500 xl:group-hover/card:mt-3 xl:group-hover/card:max-h-24 xl:group-hover/card:opacity-100 xl:text-base">${p.text}</span>
                </div>`).join('\n            ')}
        </div>
    </div>
</section>

<section id="contacts" class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        ${sectionHead('Контакты', 'Записаться на консультацию', 'Оставьте заявку, и наш менеджер свяжется с вами. Проконсультируем по планировкам, запишем на просмотр и поможем оформить сделку.')}
        <div class="grid gap-4 xl:grid-cols-2">
            <div class="flex flex-col gap-7 rounded-[28px] bg-night p-6 text-white xl:rounded-[44px] xl:p-12">
                <a href="${c.phone_href}" class="flex items-center gap-4 text-[26px] font-bold leading-none tracking-[-.03em] md:text-[34px] xl:gap-[18px] xl:text-[52px]">
                    <span class="grid size-[52px] shrink-0 place-items-center rounded-full bg-sunset xl:size-[72px]">${icon('phone', 28)}</span>${c.phone}</a>
                <p class="text-white/80 xl:text-lg">Расскажем о проекте, квартирах и старте продаж.</p>
                <div class="flex flex-wrap gap-2.5">
                    ${c.messengers.map((m) => `<a href="${href(m.url)}" class="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-white/10 pl-3.5 pr-[22px] text-sm font-bold hover:bg-white/20 xl:h-[54px] xl:text-base">${icon(m.icon, 26)}${m.title}</a>`).join('\n                    ')}
                </div>
                <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_240px]">
                    <div class="flex flex-col gap-1.5">
                        <small class="text-sm text-white/60">${c.office.label}</small>
                        <b class="whitespace-pre-line text-[22px] leading-tight">${esc(c.office.address)}</b>
                        <a href="${c.office.map_url}" target="_blank" rel="noopener" class="mt-2 inline-flex items-center gap-1.5 font-bold text-sunset">Открыть в картах ${icon('arrowUR', 18)}</a>
                    </div>
                    <div class="relative h-[170px] overflow-hidden rounded-3xl">
                        <img src="${img('/images/map/map_office.png')}" alt="Офис на карте" loading="lazy" class="size-full object-cover">
                        <span class="absolute left-1/2 top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sunset text-white">${icon('pin', 18)}</span>
                    </div>
                </div>
            </div>
            <div class="rounded-[28px] bg-white p-6 shadow-soft xl:rounded-[44px] xl:p-12">
                <h3 class="h3 mb-7">Оставить заявку</h3>
                ${form()}
            </div>
        </div>
    </div>
</section>`;
}

function catalogContent(total, bounds, sections) {
    const rooms = { 0: 'Студия', 1: '1', 2: '2', 3: '3', 4: '4+' };
    return `<div class="js-catalog" data-endpoint="${href('/api/flats.json')}">
    <section class="pb-8 pt-[calc(64px+32px)] md:pt-[calc(76px+40px)] xl:pt-[calc(88px+48px)]">
        <div class="wrap">
            <nav class="mb-5 flex gap-2.5 text-sm text-graphite"><a href="${href('/')}">Главная</a><span>/</span><b class="text-night">Выбрать квартиру</b></nav>
            <div class="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
                <h1 class="h1 md:!text-[64px] xl:!text-[88px]">Выбор квартиры</h1>
                <div class="flex flex-wrap gap-2.5">
                    <span class="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-bark/10 bg-white px-3.5 text-sm font-semibold text-bark xl:h-[46px] xl:px-5 xl:text-base">${icon('door', 18)}${total} квартир в продаже</span>
                    <span class="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-bark/10 bg-white px-3.5 text-sm font-semibold text-bark xl:h-[46px] xl:px-5 xl:text-base">${icon('height', 18)}Потолки 2,8 м</span>
                    <span class="inline-flex h-[38px] items-center rounded-full bg-sunset px-3.5 text-sm font-semibold text-white xl:h-[46px] xl:px-5 xl:text-base">от 7,5 млн ₽</span>
                </div>
            </div>
        </div>
    </section>
    <section>
        <div class="wrap">
            <form class="js-filters fixed inset-0 z-[90] hidden flex-col bg-linen md:static md:z-auto md:flex md:rounded-[36px] md:bg-white md:p-7 md:shadow-filter [&.is-open]:flex">
                <div class="flex items-center justify-between border-b border-bark/10 p-4 md:hidden">
                    <b class="text-[22px]">Фильтры</b>
                    <button type="button" class="js-filters-close grid size-[52px] place-items-center rounded-full bg-white" aria-label="Закрыть">${icon('close', 22)}</button>
                </div>
                <div class="flex flex-1 flex-col gap-[22px] overflow-y-auto px-4 py-5 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:p-0 xl:grid-cols-[1.25fr_1fr_1fr_.8fr]">
                    <div>
                        <span class="mb-2.5 block text-sm font-semibold text-graphite">Комнатность</span>
                        <div class="flex gap-1.5">
                            ${Object.entries(rooms).map(([v, t]) => `<label class="flex-1"><input type="checkbox" name="rooms[]" value="${v}" class="peer sr-only"><span class="grid h-[52px] cursor-pointer place-items-center rounded-2xl bg-linen font-bold peer-checked:bg-night peer-checked:text-white">${t}</span></label>`).join('\n                            ')}
                        </div>
                    </div>
                    ${range('price', 'Стоимость, млн ₽', bounds.price[0], bounds.price[1], 0.1)}
                    ${range('area', 'Площадь, м²', bounds.area[0], bounds.area[1], 1)}
                    ${range('floor', 'Этаж', bounds.floor[0], bounds.floor[1], 1, true)}
                    <div class="md:col-span-2 xl:col-span-3">
                        <span class="mb-2.5 block text-sm font-semibold text-graphite">Секция</span>
                        <div class="flex flex-wrap gap-2">
                            ${sections.map((s) => `<label><input type="checkbox" name="sections[]" value="${s}" class="peer sr-only"><span class="inline-flex h-12 cursor-pointer items-center rounded-full bg-linen px-5 text-[15px] font-bold peer-checked:bg-night peer-checked:text-white">Секция ${s}</span></label>`).join('\n                            ')}
                        </div>
                    </div>
                    <div class="hidden items-end justify-end gap-2.5 md:flex">
                        <button type="reset" class="js-filters-reset inline-flex h-[60px] items-center gap-2 px-5 font-bold text-graphite">${icon('close', 18)}Сбросить</button>
                    </div>
                </div>
                <div class="grid grid-cols-[auto_1fr] gap-2.5 bg-white p-4 md:hidden">
                    <button type="reset" class="js-filters-reset btn btn-outline btn-sm !h-[54px]">Сбросить</button>
                    <button type="button" class="js-filters-close btn btn-primary">Показать <span class="js-total ml-1">${total}</span></button>
                </div>
            </form>
            <div class="mt-2 flex gap-2.5 md:hidden">
                <button type="button" class="js-filters-open btn btn-dark flex-1">${icon('filter', 20)}Фильтры<span class="js-filters-count"></span></button>
            </div>
            <div class="my-5 flex flex-col gap-4 xl:my-8 xl:flex-row xl:items-center xl:justify-between">
                <div class="flex flex-wrap items-center gap-4 text-[17px]">
                    <span>Найдено <b class="js-total text-[22px]">${total}</b> квартир</span>
                    <div class="js-active-filters flex flex-wrap gap-2"></div>
                </div>
                <div class="flex items-center gap-2.5">
                    <label class="relative flex h-[52px] items-center gap-2.5 rounded-full bg-white pl-5 pr-4 font-semibold shadow-small">
                        <select name="sort" class="js-sort appearance-none bg-transparent pr-6 outline-none">
                            <option value="price_asc">Сначала дешевле</option>
                            <option value="price_desc">Сначала дороже</option>
                            <option value="area_asc">По площади ↑</option>
                            <option value="area_desc">По площади ↓</option>
                        </select>
                        ${icon('filter', 18, 'pointer-events-none absolute right-4')}
                    </label>
                    <div class="ml-auto flex rounded-full bg-white p-1 shadow-small">
                        <button type="button" class="js-view grid size-11 place-items-center rounded-full text-graphite [&.is-active]:bg-night [&.is-active]:text-white is-active" data-view="grid" aria-label="Плиткой">${icon('grid', 20)}</button>
                        <button type="button" class="js-view hidden size-11 place-items-center rounded-full text-graphite md:grid [&.is-active]:bg-night [&.is-active]:text-white" data-view="list" aria-label="Списком">${icon('list', 20)}</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section>
        <div class="wrap">
            <div class="js-results relative transition-opacity [&.is-loading]:opacity-50">
                <div class="js-grid grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:gap-4"></div>
                <div class="js-list hidden overflow-hidden rounded-[32px] bg-white shadow-soft">
                    <div class="grid grid-cols-[110px_1.1fr_.8fr_.8fr_1fr_1fr_1.3fr_1.3fr_60px] items-center gap-4 bg-linen-deep px-7 py-[18px] text-[13px] font-bold uppercase tracking-[.06em] text-graphite">
                        <span>План</span><span>Тип</span><span>Площадь</span><span>Этаж</span><span>Секция</span><span>Сдача</span><span>Цена</span><span>Ипотека от</span><span></span>
                    </div>
                    <div class="js-list-body"></div>
                </div>
                <p class="js-empty hidden py-20 text-center text-lg text-graphite">По этим параметрам квартир нет. Попробуйте изменить фильтры.</p>
            </div>
            <div class="mt-8 flex flex-col items-center gap-4 md:flex-row md:justify-between">
                <button type="button" class="js-more btn btn-outline">Показать ещё</button>
                <div class="js-pages flex gap-1.5"></div>
            </div>
            <div class="mt-16 grid gap-4 xl:mt-20 xl:grid-cols-[1.4fr_1fr]">
                <div class="flex flex-col gap-6 rounded-[28px] bg-bark p-6 text-white md:flex-row md:items-center md:justify-between md:p-9 xl:rounded-[40px] xl:p-11">
                    <div><h3 class="h3 md:!text-[34px]">Не нашли подходящую?</h3><p class="mt-3 max-w-[560px] text-white/80 xl:text-[17px]">Менеджер подберёт квартиру под ваш бюджет, рассчитает ипотеку и запишет на просмотр.</p></div>
                    <button type="button" class="js-modal-open btn btn-primary" data-modal="consult">Подобрать с менеджером</button>
                </div>
                <div class="flex flex-col justify-center gap-2.5 rounded-[28px] bg-white p-6 shadow-soft md:p-9 xl:rounded-[40px]">
                    <span class="text-graphite">Отдел продаж · ежедневно 9:00–20:00</span>
                    <a href="${c.phone_href}" class="flex items-center gap-4 text-[28px] font-bold tracking-[-.03em] xl:text-[34px]"><span class="grid size-14 place-items-center rounded-full bg-sunset text-white">${icon('phone', 24)}</span>${c.phone}</a>
                </div>
            </div>
        </div>
    </section>
    <div class="h-24"></div>
    ${templates()}
    ${drawer()}
</div>`;
}

function favoritesContent() {
    return `<div class="js-favorites" data-endpoint="${href('/api/flats.json')}">
    <section class="pb-24 pt-[calc(64px+32px)] md:pt-[calc(76px+40px)] xl:pt-[calc(88px+48px)]">
        <div class="wrap">
            <nav class="mb-5 flex gap-2.5 text-sm text-graphite"><a href="${href('/')}">Главная</a><span>/</span><a href="${href('/catalog/')}">Выбрать квартиру</a><span>/</span><b class="text-night">Избранное</b></nav>
            <div class="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div><h1 class="h1 md:!text-[64px] xl:!text-[88px]">Избранное</h1><p class="mt-3 text-graphite"><span class="js-fav-total">0</span> · сохранены в этом браузере, без регистрации</p></div>
                <div class="flex items-center gap-2.5">
                    <button type="button" class="js-fav-share btn btn-outline btn-sm">${icon('share', 18)}Поделиться подборкой</button>
                    <button type="button" class="js-fav-clear inline-flex h-12 items-center gap-2 px-4 font-bold text-graphite">${icon('close', 18)}Очистить</button>
                </div>
            </div>
            <div class="js-grid grid gap-3 md:grid-cols-2 xl:grid-cols-3 xl:gap-4"></div>
            <p class="js-empty hidden py-16 text-center text-lg text-graphite">Пока пусто. Отмечайте квартиры сердечком в <a href="${href('/catalog/')}" class="text-sunset underline">каталоге</a>.</p>
            <div class="js-compare-wrap">
                <h3 class="h3 mb-5 mt-14">Сравнение</h3>
                <div class="no-scrollbar overflow-x-auto rounded-[28px] bg-white shadow-soft">
                    <table class="js-compare w-full min-w-[560px] border-collapse text-[15px]"></table>
                </div>
            </div>
            <div class="mt-14 grid gap-6 rounded-[28px] bg-bark p-6 text-white md:p-9 xl:grid-cols-[1fr_1.2fr] xl:items-center xl:rounded-[40px] xl:p-11">
                <div><h3 class="h3">Отправить подборку менеджеру</h3><p class="mt-3 text-white/80">Проверим наличие, придержим цену и пришлём условия покупки по каждой квартире.</p></div>
                <form class="js-lead-form grid gap-2.5 md:grid-cols-2" method="post" action="#">
                    <input type="hidden" name="flats" class="js-fav-input">
                    <input name="name" class="input border-0 bg-white" placeholder="Ваше имя">
                    <input name="phone" type="tel" class="js-phone-mask input border-0 bg-white" placeholder="+7 (___) ___-__-__" required>
                    <button type="submit" class="btn btn-primary md:col-span-2 md:w-full">Отправить подборку</button>
                </form>
            </div>
            <div class="mt-5 flex items-start gap-3 rounded-[20px] bg-linen-deep p-5 text-sm text-graphite">${icon('heart', 20, 'text-sunset')}<span>Избранное хранится на этом устройстве. Чтобы открыть подборку на телефоне или отправить близким — нажмите «Поделиться подборкой» и скопируйте ссылку.</span></div>
        </div>
    </section>
    ${templates()}
    ${drawer()}
</div>`;
}

function layout({ title, onHero, page, content, css, js }) {
    return `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="site-base" content="${BASE}">
    <title>${title}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${href('/' + css)}">
    <script type="module" src="${href('/' + js)}"></script>
</head>
<body>
    ${header(onHero, page)}
    <main>
        ${content}
    </main>
    ${footer()}
    ${menu()}
    ${modal()}
</body>
</html>`;
}

function copyDir(src, dest) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const from = path.join(src, entry.name);
        const to = path.join(dest, entry.name);
        if (entry.isDirectory()) copyDir(from, to);
        else fs.copyFileSync(from, to);
    }
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/build/manifest.json'), 'utf8'));
const css = `build/${manifest['resources/css/app.css'].file}`;
const js = `build/${manifest['resources/js/app.js'].file}`;

const flats = flatsRaw.map((f) => ({
    id: String(f.flat_id),
    room: String(f.room),
    name: `Евро-${f.room}`,
    tag: `${f.room}Е`,
    area: Number(f.area),
    living_area: Number(f.living_area),
    floor: Number(f.floor),
    floors_total: 25,
    entrance: String(f.entrance),
    apartment: String(f.apartment),
    price: Number(f.price),
    deadline: 'III кв. 2029',
    finish: 'Черновая',
    img: f.img,
    promo: ['213', '462'].includes(String(f.apartment)),
}));
const prices = flats.map((f) => f.price);
const areas = flats.map((f) => f.area);
const floors = flats.map((f) => f.floor);
const bounds = {
    price: [Math.floor(Math.min(...prices) / 1e5) / 10, Math.ceil(Math.max(...prices) / 1e5) / 10],
    area: [Math.floor(Math.min(...areas)), Math.ceil(Math.max(...areas))],
    floor: [Math.min(...floors), Math.max(...floors)],
};
const sections = [...new Set(flats.map((f) => f.entrance))].sort();

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'catalog/favorites'), { recursive: true });
fs.mkdirSync(path.join(out, 'api'), { recursive: true });
copyDir(path.join(root, 'public/images'), path.join(out, 'images'));
copyDir(path.join(root, 'public/build'), path.join(out, 'build'));
fs.writeFileSync(path.join(out, 'api/flats.json'), JSON.stringify(flats, null, 2));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'index.html'), layout({
    title: 'Культура традиций — жилой квартал в Хабаровске',
    onHero: true,
    page: 'home',
    content: landingContent(),
    css, js,
}));
fs.writeFileSync(path.join(out, 'catalog/index.html'), layout({
    title: 'Выбор квартиры — Культура традиций',
    onHero: false,
    page: 'catalog',
    content: catalogContent(flats.length, bounds, sections),
    css, js,
}));
fs.writeFileSync(path.join(out, 'catalog/favorites/index.html'), layout({
    title: 'Избранное — Культура традиций',
    onHero: false,
    page: 'favorites',
    content: favoritesContent(),
    css, js,
}));
fs.writeFileSync(path.join(out, '404.html'), `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${BASE}/"><title>Страница не найдена</title></head><body><p><a href="${BASE}/">На главную</a></p></body></html>`);

console.log(`Static site written to docs/ (base ${BASE || '/'})`);
console.log(`CSS ${css}`);
console.log(`JS ${js}`);
console.log(`Icons loaded: ${Object.keys(ICONS).length}`);
