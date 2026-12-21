{{-- Карточка квартиры: на десктопе/планшете — сайдбар справа, на телефоне — на весь экран. Заполняет JS --}}
<div class="js-drawer fixed inset-0 z-[90]" hidden>
    <div class="js-drawer-close absolute inset-0 bg-night/55"></div>
    <aside class="absolute inset-0 flex flex-col overflow-y-auto bg-linen md:left-auto md:w-[600px] md:rounded-l-[36px] xl:w-[720px]">
        <div class="sticky top-0 z-10 flex items-center justify-between border-b border-bark/10 bg-linen px-4 py-4 md:px-8 md:py-6">
            <span class="flex gap-1.5">
                <span class="inline-flex h-[30px] items-center rounded-full bg-night px-3 text-[13px] font-bold text-white" data-f="tag"></span>
                <span class="inline-flex h-[30px] items-center rounded-full bg-white px-3 text-[13px] font-bold" data-f="section"></span>
                <span class="hidden h-[30px] items-center rounded-full bg-white px-3 text-[13px] font-bold md:inline-flex" data-f="apartment"></span>
            </span>
            <span class="flex gap-2">
                <button type="button" class="js-fav grid size-11 place-items-center rounded-full bg-white xl:size-[52px] [&.is-active]:bg-sunset [&.is-active]:text-white" aria-label="В избранное"><x-icon name="heart" /></button>
                <button type="button" class="js-share hidden size-11 place-items-center rounded-full bg-white md:grid xl:size-[52px]" aria-label="Поделиться"><x-icon name="share" /></button>
                <button type="button" class="js-drawer-close grid size-11 place-items-center rounded-full bg-night text-white xl:size-[52px]" aria-label="Закрыть"><x-icon name="close" /></button>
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
                <div class="kv !text-[15px] border-0"><span>Планировка</span><a data-f="pdf" class="flex items-center gap-1.5 font-bold" download>PDF <x-icon name="download" size="16" /></a></div>
            </div>
        </div>
        <div class="sticky bottom-0 grid gap-2.5 border-t border-bark/10 bg-white px-4 py-4 md:grid-cols-2 md:px-8 md:py-5">
            <button type="button" class="js-modal-open btn btn-primary md:w-full" data-modal="consult">Забронировать</button>
            <button type="button" class="js-modal-open btn btn-dark md:w-full" data-modal="consult">Получить консультацию</button>
        </div>
    </aside>
</div>
