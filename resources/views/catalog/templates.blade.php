{{-- Шаблоны для JS. Поля заполняются по data-f="…", классы js-* — точки привязки скрипта --}}
<template class="js-card-tpl">
    <article class="js-card group relative flex cursor-pointer flex-col rounded-[32px] bg-white p-[18px] shadow-soft transition-shadow hover:shadow-[0_0_0_3px_var(--color-sunset)]">
        <div class="flex items-center justify-between">
            <div class="flex gap-1.5">
                <span class="inline-flex h-[30px] items-center rounded-full bg-night px-3 text-[13px] font-bold text-white" data-f="tag"></span>
                <span class="inline-flex h-[30px] items-center rounded-full bg-linen px-3 text-[13px] font-bold" data-f="section"></span>
                <span class="js-promo inline-flex h-[30px] items-center rounded-full bg-sunset px-3 text-[13px] font-bold text-white" hidden>Акция</span>
            </div>
            <button type="button" class="js-fav grid size-10 place-items-center rounded-full bg-linen text-night [&.is-active]:bg-sunset [&.is-active]:text-white" aria-label="В избранное"><x-icon name="heart" size="18" /></button>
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
            <i class="grid size-[34px] place-items-center rounded-full bg-sunset text-white"><x-icon name="arrowUR" size="16" /></i>
        </div>
    </article>
</template>

<template class="js-row-tpl">
    <div class="js-card grid cursor-pointer grid-cols-[110px_1.1fr_.8fr_.8fr_1fr_1fr_1.3fr_1.3fr_60px] items-center gap-4 border-b border-bark/10 px-7 py-3.5 hover:bg-linen">
        <img data-f="img" alt="" loading="lazy" class="h-[70px] w-[90px] object-contain">
        <b data-f="name"></b><span data-f="area"></span><span data-f="floor"></span><span data-f="section"></span><span data-f="deadline"></span>
        <strong class="text-lg" data-f="price"></strong><span data-f="mortgage"></span>
        <button type="button" class="js-fav grid size-10 place-items-center rounded-full bg-linen [&.is-active]:bg-sunset [&.is-active]:text-white" aria-label="В избранное"><x-icon name="heart" size="18" /></button>
    </div>
</template>

<template class="js-chip-tpl">
    <button type="button" class="js-chip inline-flex h-[38px] items-center gap-1.5 rounded-full bg-linen-deep pl-3.5 pr-2.5 text-sm font-semibold"><span data-f="text"></span><x-icon name="close" size="14" /></button>
</template>
