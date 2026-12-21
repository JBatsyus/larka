{{-- Попап «Получить консультацию». Открывается любой кнопкой .js-modal-open[data-modal="consult"] --}}
<div class="js-modal fixed inset-0 z-[95] flex items-end justify-center bg-night/60 md:items-center" data-modal="consult" hidden>
    <div class="relative w-full rounded-t-[28px] bg-linen px-5 pb-8 pt-7 md:w-[600px] md:rounded-[36px] md:p-10 xl:w-[640px] xl:rounded-[44px] xl:p-12">
        <button type="button" class="js-modal-close absolute right-4 top-4 grid size-[52px] place-items-center rounded-full bg-white xl:right-5 xl:top-5" aria-label="Закрыть"><x-icon name="close" size="22" /></button>
        <p class="eyebrow">Консультация</p>
        <h3 class="h2 mb-3 xl:text-[40px]">Получить консультацию</h3>
        <p class="mb-7 text-graphite">Перезвоним в течение 15 минут в рабочее время.</p>
        @include('partials.form', ['short' => true, 'button' => 'Жду звонка', 'inputBg' => 'bg-white'])
    </div>
</div>
