@php($programs = config('landing.mortgage'))
{{-- 12 Ипотечный калькулятор. Вся логика — resources/js/modules/calc.js, хуки js-calc-* --}}
<section id="calc" class="js-calc py-16 md:py-[88px] xl:py-[120px]" data-programs='@json($programs)'>
    <div class="wrap">
        @include('landing.section-head', ['eyebrow' => 'Ипотека', 'title' => 'Удобный расчёт', 'lead' => 'Узнайте ежемесячный платёж за несколько секунд.'])
        <div class="no-scrollbar -mx-4 mb-3.5 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:mb-6 md:gap-2 md:px-0">
            @foreach($programs as $i => $p)
                <button type="button" class="js-calc-program pill {{ $i === 0 ? 'is-active' : '' }}" data-program="{{ $i }}">{{ $p['title'] }}</button>
            @endforeach
        </div>
        <div class="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
            <div class="rounded-[28px] bg-white p-6 shadow-soft xl:rounded-[40px] xl:p-11">
                <div class="mb-7 flex items-center gap-[18px] rounded-3xl bg-linen p-3.5">
                    <img src="/images/plans/2E_40_96.png" alt="" class="size-[76px] shrink-0 rounded-2xl bg-white object-cover">
                    <div><span class="block text-sm text-graphite">Квартира из каталога</span><b class="my-0.5 block text-lg">Евро-2 · 40,96 м² · секция 3</b><span class="block text-sm text-graphite">8 192 000 ₽</span></div>
                    <a href="{{ route('catalog') }}" class="btn btn-outline btn-sm ml-auto hidden md:inline-flex">Сменить</a>
                </div>
                <div class="grid gap-x-3.5 md:grid-cols-2">
                    <label class="mb-[30px] block"><span class="label">Стоимость квартиры, ₽</span>
                        <input type="text" inputmode="numeric" class="js-calc-price input font-semibold" value="8 192 000"></label>
                    <label class="mb-[30px] block"><span class="label">Площадь, м²</span>
                        <span class="input"><input type="text" inputmode="decimal" class="js-calc-area w-full bg-transparent font-semibold outline-none" value="40,96"><span class="js-calc-limit shrink-0 text-sm font-medium text-graphite">лимит 6 млн ₽</span></span></label>
                </div>
                <div class="mb-[30px]">
                    <div class="mb-3 flex items-baseline justify-between"><span class="text-[15px] font-semibold text-graphite">Первоначальный взнос</span><b class="js-calc-pv-out text-[17px] tracking-[-.02em] xl:text-[22px]">—</b></div>
                    <input type="range" class="js-calc-pv w-full accent-sunset" min="20.1" max="99" step="0.1" value="26.8">
                    <div class="mt-1.5 flex justify-between text-[13px] text-graphite"><span class="js-calc-pv-min">от 20,1%</span><span>99%</span></div>
                    <div class="js-calc-warn mt-3.5 flex items-start gap-3 rounded-[18px] bg-sunset/10 px-4 py-3.5 text-sm leading-snug text-bark" hidden>
                        <x-icon name="shield" size="20" class="text-sunset" /><span class="js-calc-warn-text"></span>
                    </div>
                </div>
                <div>
                    <div class="mb-3 flex items-baseline justify-between"><span class="text-[15px] font-semibold text-graphite">Срок кредита</span><b class="js-calc-term-out text-[17px] tracking-[-.02em] xl:text-[22px]">20 лет</b></div>
                    <input type="range" class="js-calc-term w-full accent-sunset" min="1" max="30" step="1" value="20">
                    <div class="mt-1.5 flex justify-between text-[13px] text-graphite"><span>1 год</span><span>30 лет</span></div>
                </div>
            </div>
            <div class="flex flex-col rounded-[28px] bg-bark p-6 text-white xl:rounded-[40px] xl:p-11">
                <p class="eyebrow !text-white/80">Платёж в месяц</p>
                <div class="js-calc-sum text-[52px] font-bold leading-none tracking-[-.04em] md:text-[64px] xl:text-[80px]">—</div>
                <div class="mt-8 mb-7 [&>div]:flex [&>div]:justify-between [&>div]:border-b [&>div]:border-white/20 [&>div]:py-3.5">
                    <div><span>Ставка</span><strong class="js-calc-rate">—</strong></div>
                    <div><span>Сумма кредита</span><strong class="js-calc-loan">—</strong></div>
                    <div><span>Первоначальный взнос</span><strong class="js-calc-pv-sum">—</strong></div>
                    <div><span>Программа действует</span><strong class="js-calc-until">—</strong></div>
                </div>
                <button type="button" class="js-modal-open btn btn-primary mt-auto" data-modal="consult">Получить консультацию</button>
            </div>
        </div>
        <p class="mt-5 text-sm text-graphite">Расчёт предварительный и не является предложением банка. Окончательные условия, ПСК и возможность выдачи уточняются в банке. Без учёта страховки и дополнительных расходов.</p>
    </div>
</section>
