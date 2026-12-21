@php($c = config('landing'))
{{-- 14 Контакты и форма заявки --}}
<section id="contacts" class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Контакты', 'title' => 'Записаться на консультацию', 'lead' => 'Оставьте заявку, и наш менеджер свяжется с вами. Проконсультируем по планировкам, запишем на просмотр и поможем оформить сделку.'])
        <div class="grid gap-4 xl:grid-cols-2">
            <div class="flex flex-col gap-7 rounded-[28px] bg-night p-6 text-white xl:rounded-[44px] xl:p-12">
                <a href="{{ $c['phone_href'] }}" class="flex items-center gap-4 text-[26px] font-bold leading-none tracking-[-.03em] md:text-[34px] xl:gap-[18px] xl:text-[52px]">
                    <span class="grid size-[52px] shrink-0 place-items-center rounded-full bg-sunset xl:size-[72px]"><x-icon name="phone" size="28" /></span>{{ $c['phone'] }}</a>
                <p class="text-white/80 xl:text-lg">Расскажем о проекте, квартирах и старте продаж.</p>
                <div class="flex flex-wrap gap-2.5">
                    @foreach($c['messengers'] as $m)
                        <a href="{{ $m['url'] }}" class="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-white/10 pl-3.5 pr-[22px] text-sm font-bold hover:bg-white/20 xl:h-[54px] xl:text-base"><x-icon :name="$m['icon']" size="26" />{{ $m['title'] }}</a>
                    @endforeach
                </div>
                <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_240px]">
                    <div class="flex flex-col gap-1.5">
                        <small class="text-sm text-white/60">{{ $c['office']['label'] }}</small>
                        <b class="whitespace-pre-line text-[22px] leading-tight">{{ $c['office']['address'] }}</b>
                        <a href="{{ $c['office']['map_url'] }}" target="_blank" rel="noopener" class="mt-2 inline-flex items-center gap-1.5 font-bold text-sunset">Открыть в картах <x-icon name="arrowUR" size="18" /></a>
                    </div>
                    <div class="relative h-[170px] overflow-hidden rounded-3xl">
                        <img src="/images/map/map_office.png" alt="Офис на карте" loading="lazy" class="size-full object-cover">
                        <span class="absolute left-1/2 top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sunset text-white"><x-icon name="pin" size="18" /></span>
                    </div>
                </div>
            </div>
            <div class="rounded-[28px] bg-white p-6 shadow-soft xl:rounded-[44px] xl:p-12">
                <h3 class="h3 mb-7">Оставить заявку</h3>
                @include('partials.form')
            </div>
        </div>
    </div>
</section>
