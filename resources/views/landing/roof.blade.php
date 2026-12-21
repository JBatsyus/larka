@php($photos = config('landing.roof'))
{{-- 07 Крыша и добрососедство (тёмная секция) --}}
<section class="bg-bark py-16 text-white md:py-[88px] xl:py-[120px]">
    <div class="wrap js-slider grid gap-4 xl:h-[640px] xl:grid-cols-[420px_1fr_1fr]">
        <div class="flex flex-col justify-between xl:py-2">
            <div>
                <p class="eyebrow">Крыша и добрососедство</p>
                <h2 class="h2">Территория общих традиций</h2>
                <p class="lead !text-white/80">Эксплуатируемая кровля объединяет жителей: место для отдыха, встреч и спокойных вечеров. Подняться сюда можно прямо на лифте, а виды на город делают это пространство особенным.</p>
                <div class="mt-5 flex flex-wrap gap-2 xl:mt-7"><span class="tag"><x-icon name="elevator" size="20" />Подъём на лифте</span><span class="tag"><x-icon name="tree" size="20" />Террасы и зелень</span></div>
            </div>
            <div class="mt-6 flex items-center gap-3">
                <button type="button" class="js-slider-prev round round-light" aria-label="Назад"><x-icon name="arrowL" size="22" /></button>
                <button type="button" class="js-slider-next round border-sunset bg-sunset text-white" aria-label="Вперёд"><x-icon name="arrowR" size="22" /></button>
                <span class="js-slider-count ml-2 font-bold">01 / {{ str_pad(count($photos), 2, '0', STR_PAD_LEFT) }}</span>
            </div>
        </div>
        {{-- на телефоне/планшете одно фото, на десктопе два рядом: второе — следующий слайд --}}
        <div class="relative h-[420px] overflow-hidden rounded-[28px] md:h-[520px] xl:col-span-2 xl:h-auto xl:rounded-[36px]">
            @foreach($photos as $i => $src)
                <img src="{{ $src }}" alt="Кровля" loading="lazy" @class(['js-slide absolute inset-0 size-full object-cover transition-opacity duration-500', 'opacity-0' => $i > 0])>
            @endforeach
        </div>
    </div>
</section>
