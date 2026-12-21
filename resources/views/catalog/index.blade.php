@extends('layouts.app')
@section('title', 'Выбор квартиры — Культура традиций')

@section('content')
{{-- Каталог: фильтры отправляются AJAX-ом на /api/flats (resources/js/modules/catalog.js), карточки рисуются из <template> --}}
<div class="js-catalog" data-endpoint="{{ route('api.flats') }}">
    <section class="pb-8 pt-[calc(64px+32px)] md:pt-[calc(76px+40px)] xl:pt-[calc(88px+48px)]">
        <div class="wrap">
            <nav class="mb-5 flex gap-2.5 text-sm text-graphite"><a href="{{ route('home') }}">Главная</a><span>/</span><b class="text-night">Выбрать квартиру</b></nav>
            <div class="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
                <h1 class="h1 md:!text-[64px] xl:!text-[88px]">Выбор квартиры</h1>
                <div class="flex flex-wrap gap-2.5">
                    <span class="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-bark/10 bg-white px-3.5 text-sm font-semibold text-bark xl:h-[46px] xl:px-5 xl:text-base"><x-icon name="door" size="18" />{{ $total }} квартир в продаже</span>
                    <span class="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-bark/10 bg-white px-3.5 text-sm font-semibold text-bark xl:h-[46px] xl:px-5 xl:text-base"><x-icon name="height" size="18" />Потолки 2,8 м</span>
                    <span class="inline-flex h-[38px] items-center rounded-full bg-sunset px-3.5 text-sm font-semibold text-white xl:h-[46px] xl:px-5 xl:text-base">от 7,5 млн ₽</span>
                </div>
            </div>
        </div>
    </section>

    <section>
        <div class="wrap">
            {{-- Фильтры. На телефоне — полноэкранный лист (js-filters-sheet), на планшете и десктопе — панель --}}
            <form class="js-filters fixed inset-0 z-[90] hidden flex-col bg-linen md:static md:z-auto md:flex md:rounded-[36px] md:bg-white md:p-7 md:shadow-filter [&.is-open]:flex">
                <div class="flex items-center justify-between border-b border-bark/10 p-4 md:hidden">
                    <b class="text-[22px]">Фильтры</b>
                    <button type="button" class="js-filters-close grid size-[52px] place-items-center rounded-full bg-white" aria-label="Закрыть"><x-icon name="close" size="22" /></button>
                </div>
                <div class="flex flex-1 flex-col gap-[22px] overflow-y-auto px-4 py-5 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:p-0 xl:grid-cols-[1.25fr_1fr_1fr_.8fr]">
                    <div>
                        <span class="mb-2.5 block text-sm font-semibold text-graphite">Комнатность</span>
                        <div class="flex gap-1.5">
                            @foreach(['0' => 'Студия', '1' => '1', '2' => '2', '3' => '3', '4' => '4+'] as $v => $t)
                                <label class="flex-1"><input type="checkbox" name="rooms[]" value="{{ $v }}" class="peer sr-only"><span class="grid h-[52px] cursor-pointer place-items-center rounded-2xl bg-linen font-bold peer-checked:bg-night peer-checked:text-white">{{ $t }}</span></label>
                            @endforeach
                        </div>
                    </div>
                    @include('catalog.range', ['name' => 'price', 'label' => 'Стоимость, млн ₽', 'min' => $bounds['price'][0], 'max' => $bounds['price'][1], 'step' => 0.1])
                    @include('catalog.range', ['name' => 'area', 'label' => 'Площадь, м²', 'min' => $bounds['area'][0], 'max' => $bounds['area'][1], 'step' => 1])
                    @include('catalog.range', ['name' => 'floor', 'label' => 'Этаж', 'min' => $bounds['floor'][0], 'max' => $bounds['floor'][1], 'step' => 1, 'noSlider' => true])
                    <div class="md:col-span-2 xl:col-span-3">
                        <span class="mb-2.5 block text-sm font-semibold text-graphite">Секция</span>
                        <div class="flex flex-wrap gap-2">
                            @foreach($sections as $s)
                                <label><input type="checkbox" name="sections[]" value="{{ $s }}" class="peer sr-only"><span class="inline-flex h-12 cursor-pointer items-center rounded-full bg-linen px-5 text-[15px] font-bold peer-checked:bg-night peer-checked:text-white">Секция {{ $s }}</span></label>
                            @endforeach
                        </div>
                    </div>
                    <div class="hidden items-end justify-end gap-2.5 md:flex">
                        <button type="reset" class="js-filters-reset inline-flex h-[60px] items-center gap-2 px-5 font-bold text-graphite"><x-icon name="close" size="18" />Сбросить</button>
                    </div>
                </div>
                <div class="grid grid-cols-[auto_1fr] gap-2.5 bg-white p-4 md:hidden">
                    <button type="reset" class="js-filters-reset btn btn-outline btn-sm !h-[54px]">Сбросить</button>
                    <button type="button" class="js-filters-close btn btn-primary">Показать <span class="js-total ml-1">{{ $total }}</span></button>
                </div>
            </form>

            {{-- Мобильная панель: кнопка фильтров и вид --}}
            <div class="mt-2 flex gap-2.5 md:hidden">
                <button type="button" class="js-filters-open btn btn-dark flex-1"><x-icon name="filter" size="20" />Фильтры<span class="js-filters-count"></span></button>
            </div>

            <div class="my-5 flex flex-col gap-4 xl:my-8 xl:flex-row xl:items-center xl:justify-between">
                <div class="flex flex-wrap items-center gap-4 text-[17px]">
                    <span>Найдено <b class="js-total text-[22px]">{{ $total }}</b> квартир</span>
                    <div class="js-active-filters flex flex-wrap gap-2"></div>
                </div>
                <div class="flex items-center gap-2.5">
                    <label class="relative flex h-[52px] items-center gap-2.5 rounded-full bg-white pl-5 pr-4 font-semibold shadow-small">
                        <select name="sort" class="js-sort appearance-none bg-transparent pr-6 outline-none">
                            <option value="price_asc">Сначала дешевле</option>
                            <option value="price_desc">Сначала дороже</option>
                            <option value="area_asc">По площади ↑</option>
                            <option value="area_desc">По площади ↓</option>
                        </select>
                        <x-icon name="filter" size="18" class="pointer-events-none absolute right-4" />
                    </label>
                    <div class="ml-auto flex rounded-full bg-white p-1 shadow-small">
                        <button type="button" class="js-view grid size-11 place-items-center rounded-full text-graphite [&.is-active]:bg-night [&.is-active]:text-white is-active" data-view="grid" aria-label="Плиткой"><x-icon name="grid" size="20" /></button>
                        <button type="button" class="js-view hidden size-11 place-items-center rounded-full text-graphite md:grid [&.is-active]:bg-night [&.is-active]:text-white" data-view="list" aria-label="Списком"><x-icon name="list" size="20" /></button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section>
        <div class="wrap">
            <div class="js-results relative transition-opacity [&.is-loading]:opacity-50">
                <div class="js-grid grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:gap-4"></div>
                <div class="js-list hidden overflow-hidden rounded-[32px] bg-white shadow-soft">
                    <div class="grid grid-cols-[110px_1.1fr_.8fr_.8fr_1fr_1fr_1.3fr_1.3fr_60px] items-center gap-4 bg-linen-deep px-7 py-[18px] text-[13px] font-bold uppercase tracking-[.06em] text-graphite">
                        <span>План</span><span>Тип</span><span>Площадь</span><span>Этаж</span><span>Секция</span><span>Сдача</span><span>Цена</span><span>Ипотека от</span><span></span>
                    </div>
                    <div class="js-list-body"></div>
                </div>
                <p class="js-empty hidden py-20 text-center text-lg text-graphite">По этим параметрам квартир нет. Попробуйте изменить фильтры.</p>
            </div>
            <div class="mt-8 flex flex-col items-center gap-4 md:flex-row md:justify-between">
                <button type="button" class="js-more btn btn-outline">Показать ещё</button>
                <div class="js-pages flex gap-1.5"></div>
            </div>

            <div class="mt-16 grid gap-4 xl:mt-20 xl:grid-cols-[1.4fr_1fr]">
                <div class="flex flex-col gap-6 rounded-[28px] bg-bark p-6 text-white md:flex-row md:items-center md:justify-between md:p-9 xl:rounded-[40px] xl:p-11">
                    <div><h3 class="h3 md:!text-[34px]">Не нашли подходящую?</h3><p class="mt-3 max-w-[560px] text-white/80 xl:text-[17px]">Менеджер подберёт квартиру под ваш бюджет, рассчитает ипотеку и запишет на просмотр.</p></div>
                    <button type="button" class="js-modal-open btn btn-primary" data-modal="consult">Подобрать с менеджером</button>
                </div>
                <div class="flex flex-col justify-center gap-2.5 rounded-[28px] bg-white p-6 shadow-soft md:p-9 xl:rounded-[40px]">
                    <span class="text-graphite">Отдел продаж · ежедневно 9:00–20:00</span>
                    <a href="{{ config('landing.phone_href') }}" class="flex items-center gap-4 text-[28px] font-bold tracking-[-.03em] xl:text-[34px]"><span class="grid size-14 place-items-center rounded-full bg-sunset text-white"><x-icon name="phone" size="24" /></span>{{ config('landing.phone') }}</a>
                </div>
            </div>
        </div>
    </section>
    <div class="h-24"></div>

    @include('catalog.templates')
    @include('catalog.drawer')
</div>
@endsection
