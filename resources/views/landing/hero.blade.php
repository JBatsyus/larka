@php($h = config('landing.hero'))
{{-- 02 Первый экран: слайдер рендеров (js-slider), плашка под текст, бабл «Старт продаж» --}}
<section class="js-slider relative h-[760px] overflow-hidden text-white md:h-[1000px]" data-autoplay="6000">
    @foreach($h['slides'] as $i => $src)
        <img src="{{ $src }}" alt="" @class(['js-slide absolute inset-0 size-full object-cover transition-opacity duration-700', 'opacity-0' => $i > 0]) @if($i === 0) fetchpriority="high" @else loading="lazy" @endif>
    @endforeach
    <div class="absolute inset-0 bg-gradient-to-b from-night/35 to-night/75"></div>

    {{-- бабл справа (планшет и десктоп) --}}
    <div class="absolute right-8 top-[150px] hidden md:block xl:right-[max(80px,calc((100%-1600px)/2))] xl:top-[300px]">
        <div class="bubble bubble-tail-end max-w-[280px]">
            <span class="bubble__kicker">Старт продаж</span>
            <span class="bubble__title">Квартиры<br>от 7,5 млн ₽</span>
        </div>
    </div>

    <div class="wrap absolute inset-x-0 bottom-24 xl:bottom-[120px]">
        {{-- полупрозрачная плашка под текст: левый край вровень с кнопками --}}
        <div class="rounded-3xl bg-night/20 p-5 backdrop-blur-md md:max-w-[640px] md:p-8 xl:max-w-[700px] xl:rounded-[32px] xl:px-10 xl:pb-7 xl:pt-7">
            <p class="eyebrow tracking-[.06em] !text-white/85 md:tracking-[.14em]">Жилой квартал · Индустриальный район · Хабаровск</p>
            <h1 class="h1 -ml-[3px] xl:-ml-[7px]">Культура<br>Традиций</h1>
            <p class="lead !text-white/90 md:!text-[19px] xl:!text-[21px]">Современный жилой квартал в Индустриальном районе Хабаровска, созданный для полноценной жизни в городе.</p>
        </div>
        <div class="mt-5 flex flex-wrap gap-2 xl:mt-7 xl:gap-2.5">
            @foreach($h['triggers'] as $t)
                <span class="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-white/30 bg-white/15 px-3.5 text-sm font-semibold backdrop-blur xl:h-[46px] xl:px-5 xl:text-base"><x-icon :name="$t['icon']" size="18" />{{ $t['text'] }}</span>
            @endforeach
        </div>
        <div class="mt-6 flex flex-col gap-2.5 md:flex-row md:gap-3 xl:mt-9">
            <button type="button" class="js-modal-open btn btn-primary" data-modal="consult">Получить консультацию</button>
            <a href="#plans" class="btn btn-outline-light">Подобрать планировку</a>
        </div>
    </div>

    {{-- управление слайдером --}}
    <div class="absolute inset-x-4 bottom-8 flex items-center justify-between gap-[18px] md:inset-x-8 xl:inset-x-auto xl:bottom-[120px] xl:right-[max(80px,calc((100%-1600px)/2))] xl:justify-end">
        <span class="js-slider-count text-base font-bold">01 / {{ str_pad(count($h['slides']), 2, '0', STR_PAD_LEFT) }}</span>
        <div class="flex gap-1.5">
            @foreach($h['slides'] as $i => $s)
                <button type="button" class="js-slider-dot h-[3px] w-11 rounded bg-white/35 [&.is-active]:bg-white {{ $i === 0 ? 'is-active' : '' }}" aria-label="Слайд {{ $i + 1 }}"></button>
            @endforeach
        </div>
        <button type="button" class="js-slider-prev round round-light hidden xl:grid" aria-label="Назад"><x-icon name="arrowL" size="22" /></button>
        <button type="button" class="js-slider-next round round-light hidden xl:grid" aria-label="Вперёд"><x-icon name="arrowR" size="22" /></button>
    </div>
</section>
