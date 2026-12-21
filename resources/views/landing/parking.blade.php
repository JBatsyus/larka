{{-- 08 Паркинг --}}
<section class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap grid items-center gap-7 xl:grid-cols-[1.25fr_1fr] xl:gap-16">
        <div class="grid grid-cols-2 grid-rows-[240px_150px] gap-2.5 md:grid-rows-[380px_220px] xl:grid-rows-[380px_240px] xl:gap-4">
            <img src="/images/renders/park1.jpg" alt="Въезд в паркинг" loading="lazy" class="col-span-2 size-full rounded-[22px] object-cover xl:rounded-[32px]">
            <img src="/images/renders/park3.jpg" alt="" loading="lazy" class="size-full rounded-[22px] object-cover xl:rounded-[32px]">
            <img src="/images/renders/park2.jpg" alt="" loading="lazy" class="size-full rounded-[22px] object-cover xl:rounded-[32px]">
        </div>
        <div>
            <p class="eyebrow">Паркинг</p>
            <h2 class="h2">Для вашего автомобиля</h2>
            <p class="lead">Забудьте о поиске места во дворе. Подземный паркинг с автоматической системой въезда и отапливаемыми въездами-выездами. Есть места с зарядными станциями для электромобилей.</p>
            <div class="mt-5 grid grid-cols-2 gap-2 md:gap-2.5 xl:mt-9 xl:gap-3">
                @foreach(config('landing.parking_facts') as $f)
                    <div class="card !rounded-[20px] p-4 xl:!rounded-3xl xl:p-[22px]">
                        <strong class="block text-2xl font-bold leading-tight tracking-[-.03em] xl:text-[34px]">{{ $f['value'] }}</strong>
                        <span class="mt-2 flex items-center gap-2 text-[13px] text-graphite xl:text-[15px]"><x-icon :name="$f['icon']" size="18" />{{ $f['text'] }}</span>
                    </div>
                @endforeach
            </div>
        </div>
    </div>
</section>
