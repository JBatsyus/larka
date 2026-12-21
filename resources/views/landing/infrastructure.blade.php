@php($c = config('landing'))
{{-- 05 Инфраструктура: карта с метками + список «Рядом с домом» --}}
<section class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        <div class="mb-7 grid gap-4 md:mb-9 xl:mb-14 xl:grid-cols-[1.1fr_.9fr] xl:gap-16">
            <div>
                <p class="eyebrow">Инфраструктура</p>
                <h2 class="h2">Удобное местоположение</h2>
                <div class="mt-5 flex flex-wrap gap-2 xl:mt-7 xl:gap-2.5">
                    @foreach($c['infra_tags'] as $t)<span class="tag"><x-icon :name="$t['icon']" size="20" />{{ $t['text'] }}</span>@endforeach
                </div>
            </div>
            <p class="lead !mt-0">«Культура традиций» расположена в Индустриальном районе Хабаровска — в локации с развитой городской инфраструктурой и удобной транспортной доступностью. Территория продолжает развиваться: появляются новые социальные объекты и расширяются возможности района.</p>
        </div>

        <div class="relative">
            <div class="relative h-[460px] overflow-hidden rounded-[28px] bg-clay md:h-[620px] xl:h-[720px] xl:rounded-[44px]">
                <img src="/images/map/map_obj.png" alt="Карта района" loading="lazy" class="size-full object-cover">
                <span class="absolute left-[46%] top-[44%] h-[78px] w-[110px] rounded-[10px] border-[3px] border-sunset bg-sunset/25"></span>
                <div class="bubble absolute left-[calc(46%-8px)] top-[calc(44%-96px)] hidden !px-[18px] !py-3 xl:block">
                    <span class="bubble__kicker">Краснореченская, 118</span>
                    <span class="bubble__title !text-lg">Культура Традиций</span>
                </div>
                @foreach($c['poi'] as $p)
                    <span class="absolute grid size-7 place-items-center rounded-full bg-night text-xs font-bold text-white shadow-[0_6px_14px_rgb(43_43_43/.25)] xl:size-9 xl:text-sm" style="left: {{ $p['x'] }}%; top: {{ $p['y'] }}%">{{ $p['n'] }}</span>
                @endforeach
                <span class="absolute left-[52%] top-[60%] flex h-7 items-center gap-1.5 rounded-full bg-sunset px-3 text-[13px] font-bold text-white xl:h-[34px]"><x-icon name="bus" size="16" />Судоверфь</span>
            </div>
            <div class="mt-3 rounded-3xl bg-white p-[18px] shadow-filter xl:absolute xl:inset-y-7 xl:right-7 xl:mt-0 xl:w-[400px] xl:overflow-y-auto xl:rounded-[32px] xl:bg-white/95 xl:p-6 xl:pb-4">
                <h4 class="eyebrow !mb-3 tracking-[.12em]">Рядом с домом</h4>
                @foreach($c['poi'] as $p)
                    <div class="grid grid-cols-[30px_1fr] items-center gap-3 border-b border-bark/10 py-[5px] text-[15px] last:border-0">
                        <b class="grid size-[30px] place-items-center rounded-full bg-night text-[13px] text-white">{{ $p['n'] }}</b>
                        <span>{{ $p['title'] }}@if($p['addr'])<small class="block text-[13px] text-graphite">{{ $p['addr'] }}</small>@endif</span>
                    </div>
                @endforeach
            </div>
        </div>
        <div class="mt-10 flex justify-center"><a href="{{ route('catalog') }}" class="btn btn-primary">Выбрать квартиру</a></div>
    </div>
</section>
