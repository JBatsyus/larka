{{-- 10 Генплан. Разметка секций сейчас картинкой; на проде — SVG-полигоны с классом js-section (data-section) --}}
<section class="py-16 md:py-[88px] xl:py-[120px]">
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Генплан', 'title' => 'Пространство для жизни', 'lead' => 'Секции со свободными квартирами подсвечены. Нажмите на секцию — откроются её планировки.'])
        <div class="relative h-[440px] overflow-hidden rounded-[28px] md:h-[580px] xl:h-[880px] xl:rounded-[44px]">
            <picture>
                <source media="(min-width: 768px)" srcset="/images/renders/gp_yard_clean.jpg">
                <img src="/images/renders/gp_yard_clean_m.jpg" alt="Генплан квартала" loading="lazy" class="size-full object-cover">
            </picture>
            <picture>
                <source media="(min-width: 768px)" srcset="/images/renders/gp_overlay_full.png">
                <img src="/images/renders/gp_overlay_m.png" alt="" loading="lazy" class="absolute inset-0 size-full object-cover">
            </picture>
            <div class="bubble bubble-white absolute left-[52%] top-[5%] hidden !px-5 !py-3.5 xl:block">
                <span class="bubble__kicker !text-sunset">Секция 6 · 25 этажей</span>
                <span class="bubble__title !text-xl">48 квартир от 7,5 млн ₽</span>
            </div>
            <div class="absolute bottom-3 left-3 flex flex-col gap-1.5 md:bottom-5 md:left-5 md:flex-row xl:bottom-8 xl:left-8 xl:gap-2.5">
                <span class="inline-flex h-[34px] items-center gap-2 rounded-full bg-white/95 px-[18px] text-[13px] font-semibold xl:h-11 xl:text-[15px]"><i class="size-3.5 rounded bg-sunset"></i>Есть свободные квартиры</span>
                <span class="inline-flex h-[34px] items-center gap-2 rounded-full bg-white/95 px-[18px] text-[13px] font-semibold xl:h-11 xl:text-[15px]"><i class="size-3.5 rounded bg-night"></i>Всё продано</span>
            </div>
            <a href="{{ route('catalog') }}" class="btn btn-primary absolute bottom-5 right-5 hidden md:inline-flex xl:bottom-8 xl:right-8">Выбрать секцию</a>
        </div>
        <a href="{{ route('catalog') }}" class="btn btn-primary mt-4 md:hidden">Выбрать секцию</a>
    </div>
</section>
