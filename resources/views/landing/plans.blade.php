@php($plans = config('landing.plans'))
@php($d = config('landing.plans_default'))
{{-- 11 Планировки: табы (js-tabs) переключают панели (js-tab-panel), внутри — варианты (js-variant) --}}
<section id="plans" class="js-tabs bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Планировки', 'title' => 'Выберите свою историю', 'lead' => 'Высота потолков — 2,8 м. Дом для каждого сценария жизни.'])
        <div class="no-scrollbar -mx-4 mb-3.5 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:mb-6 md:flex-wrap md:gap-2 md:px-0">
            @foreach($plans as $i => $p)
                <button type="button" class="js-tab pill {{ $i === $d ? 'is-active' : '' }}" data-tab="{{ $i }}">{{ $p['tab'] }}</button>
            @endforeach
        </div>
        @foreach($plans as $i => $p)
            <div class="js-tab-panel grid gap-3 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr] xl:gap-4" data-tab="{{ $i }}" @if($i !== $d) hidden @endif>
                <div class="relative h-[343px] overflow-hidden rounded-[28px] bg-white md:h-auto md:min-h-[460px] xl:h-[660px] xl:rounded-[40px]">
                    @foreach($p['variants'] as $v => $src)
                        <img src="{{ $src }}" alt="Планировка {{ $p['type'] }}, вариант {{ $v + 1 }}" loading="lazy" @class(['js-variant-img absolute inset-0 size-full object-contain p-6 xl:p-12', 'hidden' => $v > 0]) data-variant="{{ $v }}">
                    @endforeach
                    @if(count($p['variants']) > 1)
                        <div class="absolute bottom-4 left-4 flex gap-2 xl:bottom-6 xl:left-6">
                            @foreach($p['variants'] as $v => $src)
                                <button type="button" class="js-variant inline-flex h-10 items-center rounded-full bg-linen px-4 text-sm font-bold [&.is-active]:bg-night [&.is-active]:text-white {{ $v === 0 ? 'is-active' : '' }}" data-variant="{{ $v }}">Вариант {{ $v + 1 }}</button>
                            @endforeach
                        </div>
                    @endif
                </div>
                <div class="flex flex-col rounded-[28px] bg-white p-6 shadow-soft xl:rounded-[40px] xl:p-11">
                    <p class="eyebrow">{{ $p['type'] }}</p>
                    <h3 class="h2 xl:!text-[44px]">{{ $p['area'] }}</h3>
                    <p class="mt-4 text-graphite xl:text-lg">{{ $p['text'] }}</p>
                    <div class="mt-6">
                        <div class="kv"><span>Комнатность</span><strong>{{ $p['rooms'] }}</strong></div>
                        <div class="kv"><span>Высота потолков</span><strong>2,8 м</strong></div>
                        <div class="kv"><span>Этажи</span><strong>{{ $p['floors'] }}</strong></div>
                        <div class="kv"><span>Отделка</span><strong>Черновая</strong></div>
                        <div class="kv"><span>Стоимость</span><strong>{{ $p['price'] }}</strong></div>
                    </div>
                    <div class="mt-auto flex flex-col gap-3 pt-7 xl:flex-row xl:flex-wrap">
                        <a href="{{ route('catalog') }}?rooms[]={{ $i }}" class="btn btn-outline">{{ $p['count'] }}</a>
                        <a href="#" class="btn btn-dark h-16 justify-between gap-[18px] pl-7 pr-2.5" target="_blank" rel="noopener">Квартирограмма<span class="grid size-[46px] place-items-center rounded-full bg-sunset"><x-icon name="arrowUR" size="20" /></span></a>
                    </div>
                </div>
            </div>
        @endforeach
    </div>
</section>
