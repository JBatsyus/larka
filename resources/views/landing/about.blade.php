{{-- 03 О проекте --}}
<section id="about" class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        <div class="grid items-center gap-7 xl:grid-cols-2 xl:gap-20">
            <div>
                <p class="eyebrow">О проекте</p>
                <h2 class="h2 mb-7">Квартал добрых традиций</h2>
                <p class="mb-[18px] text-base leading-relaxed text-graphite xl:text-[19px]">«Культура традиций» продолжает идею комфортного квартала как среды, где повседневная жизнь складывается из приятных, тёплых и повторяющихся моментов.</p>
                <p class="text-base leading-relaxed text-graphite xl:text-[19px]">Здесь комфорт раскрывается не через набор характеристик, а через сценарии: переезд, прогулку, утро на террасе, вечер во дворе, встречу с соседями.</p>
            </div>
            <div class="relative h-[340px] overflow-hidden rounded-[28px] md:h-[520px] xl:h-[640px] xl:rounded-[44px]">
                <img src="/images/renders/bird1.jpg" alt="Квартал с высоты" loading="lazy" class="size-full object-cover">
                <div class="bubble bubble-white bubble-tail-top absolute bottom-6 left-6 xl:bottom-8 xl:left-8">
                    <span class="bubble__kicker !text-sunset">Индустриальный район</span>
                    <span class="bubble__title">Весь квартал с высоты</span>
                </div>
            </div>
        </div>
        <div class="mt-7 grid grid-cols-2 gap-2.5 md:grid-cols-6 md:gap-3 xl:mt-16 xl:grid-cols-5 xl:gap-4">
            @foreach(config('landing.stats') as $s)
                <div class="card p-[18px] md:col-span-2 xl:col-span-1 xl:px-[26px] xl:py-7 [&:last-child]:col-span-2 md:[&:nth-child(4)]:col-span-3 md:[&:last-child]:col-span-3 xl:[&:nth-child(4)]:col-span-1 xl:[&:last-child]:col-span-1">
                    <div class="mb-3.5 grid size-10 place-items-center rounded-2xl bg-linen-deep text-bark xl:mb-[22px] xl:size-[52px]"><x-icon :name="$s['icon']" /></div>
                    <strong class="block text-[30px] font-bold leading-none tracking-[-.03em] md:text-4xl xl:text-[44px]">{{ $s['value'] }}</strong>
                    <span class="mt-2.5 block text-sm text-graphite xl:text-base">{{ $s['label'] }}</span>
                </div>
            @endforeach
        </div>
    </div>
</section>
