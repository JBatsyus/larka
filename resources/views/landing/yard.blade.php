@php($zones = config('landing.zones'))
{{-- 06 Благоустройство: точки на рендере двора. Наведение/нажатие на точку (js-zone-dot) показывает бабл зоны (js-zone-tip) --}}
<section class="js-yard bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Благоустройство', 'title' => 'Ваш функциональный двор', 'lead' => 'Наведите на цифру, чтобы узнать, что находится в каждой зоне двора.'])
        <div class="relative h-[420px] overflow-hidden rounded-[28px] md:h-[560px] xl:h-[820px] xl:rounded-[44px]">
            <img src="/images/renders/bird2.jpg" alt="Двор сверху" loading="lazy" class="size-full object-cover">
            @foreach($zones as $i => $z)
                <button type="button" class="js-zone-dot absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-night shadow-[0_0_0_5px_rgb(255_255_255/.35)] transition-colors xl:size-12 xl:text-[17px] xl:shadow-[0_0_0_8px_rgb(255_255_255/.35)] [&.is-active]:bg-sunset [&.is-active]:text-white [&.is-active]:shadow-[0_0_0_8px_rgb(244_109_79/.35)] {{ $i === 0 ? 'is-active' : '' }}"
                    style="left: {{ $z['x'] }}%; top: {{ $z['y'] }}%" data-zone="{{ $i }}">{{ $i + 1 }}</button>
            @endforeach
            {{-- бабл: хвостик выходит из выбранной цифры, позицию ставит JS --}}
            <div class="js-zone-tip bubble bubble-white pointer-events-none absolute hidden max-w-[340px] md:block" style="left: calc({{ $zones[0]['x'] }}% - 24px); top: calc({{ $zones[0]['y'] }}% - 28px); transform: translateY(-100%)">
                <span class="js-zone-tip-kicker bubble__kicker !text-sunset">Зона 1</span>
                <span class="js-zone-tip-title bubble__title !text-xl">{{ $zones[0]['title'] }}</span>
                <span class="js-zone-tip-text bubble__text">{{ $zones[0]['text'] }}</span>
            </div>
        </div>
        {{-- список зон: на телефоне основной способ, на десктопе дублирует точки --}}
        <div class="mt-5 grid gap-2 md:grid-cols-2 md:gap-2.5 xl:grid-cols-4 xl:gap-3.5">
            @foreach($zones as $i => $z)
                <div class="js-zone-item grid cursor-pointer grid-cols-[auto_1fr] items-start gap-4 rounded-[20px] bg-white p-4 shadow-small transition-shadow xl:rounded-[26px] xl:p-[22px] [&.is-active]:ring-2 [&.is-active]:ring-sunset" data-zone="{{ $i }}">
                    <span class="grid size-12 place-items-center rounded-2xl bg-linen-deep text-bark"><x-icon :name="$z['icon']" /></span>
                    <div><b class="block text-[17px] leading-tight">{{ $i + 1 }} · {{ $z['title'] }}</b><span class="mt-1.5 block text-sm leading-snug text-graphite">{{ $z['text'] }}</span></div>
                </div>
            @endforeach
        </div>
    </div>
    <script type="application/json" class="js-zones-data">@json($zones)</script>
</section>
