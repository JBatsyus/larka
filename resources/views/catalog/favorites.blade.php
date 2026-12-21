@extends('layouts.app')
@section('title', 'Избранное — Культура традиций')

@section('content')
{{-- Избранное хранится в localStorage (js-favorites). Квартиры подгружаются AJAX-ом по ids --}}
<div class="js-favorites" data-endpoint="{{ route('api.flats') }}">
    <section class="pb-24 pt-[calc(64px+32px)] md:pt-[calc(76px+40px)] xl:pt-[calc(88px+48px)]">
        <div class="wrap">
            <nav class="mb-5 flex gap-2.5 text-sm text-graphite"><a href="{{ route('home') }}">Главная</a><span>/</span><a href="{{ route('catalog') }}">Выбрать квартиру</a><span>/</span><b class="text-night">Избранное</b></nav>
            <div class="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div><h1 class="h1 md:!text-[64px] xl:!text-[88px]">Избранное</h1><p class="mt-3 text-graphite"><span class="js-fav-total">0</span> · сохранены в этом браузере, без регистрации</p></div>
                <div class="flex items-center gap-2.5">
                    <button type="button" class="js-fav-share btn btn-outline btn-sm"><x-icon name="share" size="18" />Поделиться подборкой</button>
                    <button type="button" class="js-fav-clear inline-flex h-12 items-center gap-2 px-4 font-bold text-graphite"><x-icon name="close" size="18" />Очистить</button>
                </div>
            </div>

            <div class="js-grid grid gap-3 md:grid-cols-2 xl:grid-cols-3 xl:gap-4"></div>
            <p class="js-empty hidden py-16 text-center text-lg text-graphite">Пока пусто. Отмечайте квартиры сердечком в <a href="{{ route('catalog') }}" class="text-sunset underline">каталоге</a>.</p>

            <div class="js-compare-wrap">
                <h3 class="h3 mb-5 mt-14">Сравнение</h3>
                {{-- первая колонка закреплена при горизонтальной прокрутке --}}
                <div class="no-scrollbar overflow-x-auto rounded-[28px] bg-white shadow-soft">
                    <table class="js-compare w-full min-w-[560px] border-collapse text-[15px]"></table>
                </div>
            </div>

            <div class="mt-14 grid gap-6 rounded-[28px] bg-bark p-6 text-white md:p-9 xl:grid-cols-[1fr_1.2fr] xl:items-center xl:rounded-[40px] xl:p-11">
                <div><h3 class="h3">Отправить подборку менеджеру</h3><p class="mt-3 text-white/80">Проверим наличие, придержим цену и пришлём условия покупки по каждой квартире.</p></div>
                <form class="js-lead-form grid gap-2.5 md:grid-cols-2" method="post" action="#">
                    @csrf
                    <input type="hidden" name="flats" class="js-fav-input">
                    <input name="name" class="input border-0 bg-white" placeholder="Ваше имя">
                    <input name="phone" type="tel" class="js-phone-mask input border-0 bg-white" placeholder="+7 (___) ___-__-__" required>
                    <button type="submit" class="btn btn-primary md:col-span-2 md:w-full">Отправить подборку</button>
                </form>
            </div>
            <div class="mt-5 flex items-start gap-3 rounded-[20px] bg-linen-deep p-5 text-sm text-graphite"><x-icon name="heart" size="20" class="text-sunset" /><span>Избранное хранится на этом устройстве. Чтобы открыть подборку на телефоне или отправить близким — нажмите «Поделиться подборкой» и скопируйте ссылку.</span></div>
        </div>
    </section>
    @include('catalog.templates')
    @include('catalog.drawer')
</div>
@endsection
