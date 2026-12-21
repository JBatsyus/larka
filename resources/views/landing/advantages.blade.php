{{-- 09 Безопасность и инновации: карточка переворачивается по наведению (десктоп) или нажатию (js-flip) --}}
<section id="advantages" class="bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Преимущества', 'title' => 'Безопасность и инновации', 'lead' => 'Всё, что делает жизнь в квартале спокойной и удобной — с первого дня.'])
        <div class="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3 xl:gap-4">
            @foreach(config('landing.advantages') as $i => $a)
                @php
                    $face = ['accent' => 'bg-sunset text-white', 'dark' => 'bg-night text-white', 'white' => 'bg-white text-night shadow-soft'][$a['style']];
                    $ic = $a['style'] === 'white' ? 'bg-linen text-bark' : 'bg-white/20 text-white';
                    // хвостик-угол: у нечётных снизу слева, у чётных снизу справа
                    $shape = $i % 2 ? 'rounded-[24px_24px_6px_24px] xl:rounded-[32px_32px_6px_32px]' : 'rounded-[24px_24px_24px_6px] xl:rounded-[32px_32px_32px_6px]';
                @endphp
                <button type="button" class="js-flip flip-scene group h-[150px] text-left md:h-[180px] xl:h-[220px]" aria-label="{{ $a['title'] }}">
                    <span class="flip-inner relative block size-full xl:group-hover:flip-on [&.is-flipped]:flip-on">
                        <span class="flip-face absolute inset-0 flex flex-col justify-between p-[18px] xl:p-7 {{ $face }} {{ $shape }}">
                            <span class="grid size-12 place-items-center rounded-2xl xl:size-16 xl:rounded-[20px] {{ $ic }}"><x-icon :name="$a['icon']" size="30" /></span>
                            <b class="text-base leading-tight tracking-[-.02em] xl:text-[22px]">{{ $a['title'] }}</b>
                        </span>
                        <span class="flip-face flip-back absolute inset-0 flex flex-col justify-center gap-2 p-[18px] xl:p-7 {{ $face }} {{ $shape }}">
                            <b class="text-[15px] leading-tight xl:text-lg">{{ $a['title'] }}</b>
                            <span class="text-[13px] leading-snug opacity-90 xl:text-base">{{ $a['text'] }}</span>
                        </span>
                    </span>
                </button>
            @endforeach
        </div>
    </div>
</section>
