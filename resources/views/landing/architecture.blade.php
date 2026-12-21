@php($slides = config('landing.architecture'))
{{-- 04 Архитектура: большой слайд + 2 превью справа (десктоп) --}}
<section class="bg-linen-deep py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Архитектура', 'title' => 'Современные фасадные решения',
            'lead' => 'Спокойная природная палитра, выразительные фасады и современные материалы. Кирпичная плитка и металлические панели создают ощущение основательности, а закрытая территория — приватности и безопасности.'])
        <div class="js-slider grid h-[420px] gap-4 md:h-[560px] xl:h-[720px] xl:grid-cols-[2fr_1fr]">
            <div class="relative overflow-hidden rounded-[28px] xl:rounded-[44px]">
                @foreach($slides as $i => $s)
                    <img src="{{ $s['img'] }}" alt="{{ $s['caption'] }}" loading="lazy" @class(['js-slide absolute inset-0 size-full object-cover transition-opacity duration-500', 'opacity-0' => $i > 0]) data-caption="{{ $s['caption'] }}">
                @endforeach
                <div class="absolute inset-x-4 bottom-4 flex items-center justify-between xl:inset-x-8 xl:bottom-8">
                    <span class="inline-flex h-11 items-center rounded-full bg-linen/95 px-5 text-[15px] font-bold"><span class="js-slider-caption">{{ $slides[0]['caption'] }}</span>&nbsp;·&nbsp;<span class="js-slider-count">01 / {{ str_pad(count($slides), 2, '0', STR_PAD_LEFT) }}</span></span>
                    <span class="flex gap-2.5">
                        <button type="button" class="js-slider-prev round border-transparent bg-white/90" aria-label="Назад"><x-icon name="arrowL" size="22" /></button>
                        <button type="button" class="js-slider-next round round-fill" aria-label="Вперёд"><x-icon name="arrowR" size="22" /></button>
                    </span>
                </div>
            </div>
            <div class="hidden grid-rows-2 gap-4 xl:grid">
                <img src="{{ $slides[1]['img'] }}" alt="" loading="lazy" class="size-full min-h-0 rounded-[32px] object-cover">
                <img src="{{ $slides[2]['img'] }}" alt="" loading="lazy" class="size-full min-h-0 rounded-[32px] object-cover">
            </div>
        </div>
    </div>
</section>
