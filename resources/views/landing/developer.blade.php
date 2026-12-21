@php($dev = config('landing.developer'))
{{-- 13 О застройщике. Десктоп: при наведении на ЖК карточка растягивается, тёмная плашка сжимается, появляется текст --}}
<section class="bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        <p class="eyebrow">Застройщик</p>
        <h2 class="h2 mb-7 md:mb-9 xl:mb-14">О застройщике</h2>
        <div class="group/dev flex flex-col gap-2.5 md:grid md:grid-cols-3 md:gap-3 xl:flex xl:h-[560px] xl:flex-row xl:gap-4">
            <div class="flex flex-col justify-between gap-7 rounded-[28px] bg-night p-7 text-white transition-all duration-500 md:col-span-3 xl:min-w-0 xl:flex-[2.2] xl:rounded-[44px] xl:p-12 xl:group-has-[.js-dev-card:hover]/dev:flex-1">
                <div class="text-[46px] font-bold leading-[.9] tracking-[-.05em] md:text-7xl xl:text-8xl">{{ $dev['title'] }}<br><em class="not-italic text-sunset">{{ $dev['subtitle'] }}</em></div>
                <div>
                    <p class="mb-[18px] text-[15px] font-bold uppercase tracking-[.14em] text-sunset">{{ $dev['claim'] }}</p>
                    <p class="text-white/80 xl:text-lg">{{ $dev['text'] }}</p>
                </div>
            </div>
            @foreach($dev['projects'] as $p)
                <div class="js-dev-card group/card relative flex h-[220px] min-w-0 flex-col justify-end overflow-hidden rounded-[22px] p-5 text-linen transition-all duration-500 md:h-[260px] xl:h-auto xl:flex-1 xl:rounded-[32px] xl:p-7 xl:hover:flex-[2.2]">
                    <img src="{{ $p['img'] }}" alt="{{ $p['title'] }}" loading="lazy" class="absolute inset-0 size-full object-cover">
                    <i class="absolute inset-0 bg-gradient-to-b from-night/0 from-35% to-night/85"></i>
                    <b class="relative text-[17px] leading-tight xl:text-[22px]">{{ $p['title'] }}</b>
                    <span class="relative mt-1 text-sm">{{ $p['type'] }}</span>
                    <span class="relative mt-2 max-w-[360px] text-sm leading-snug opacity-90 xl:mt-0 xl:max-h-0 xl:opacity-0 xl:transition-all xl:duration-500 xl:group-hover/card:mt-3 xl:group-hover/card:max-h-24 xl:group-hover/card:opacity-100 xl:text-base">{{ $p['text'] }}</span>
                </div>
            @endforeach
        </div>
    </div>
</section>
