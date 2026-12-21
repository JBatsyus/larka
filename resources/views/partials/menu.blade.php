@php($c = config('landing'))
{{-- Мобильное меню на весь экран (телефон и планшет) --}}
<div class="js-menu fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-bark p-4 text-white md:p-8" hidden>
    <div class="flex h-12 items-center justify-between">
        <x-logo-full class="h-8 w-auto" />
        <button type="button" class="js-menu-close grid size-[52px] place-items-center rounded-full bg-white text-night" aria-label="Закрыть"><x-icon name="close" size="22" /></button>
    </div>
    <nav class="mt-10 flex flex-col">
        @foreach($c['menu'] as $item)
            <a href="{{ $item['url'] }}" class="js-menu-close flex items-center justify-between border-b border-white/15 py-[18px] text-[26px] font-bold tracking-[-.02em]">{{ $item['title'] }}<x-icon name="arrowR" size="22" /></a>
        @endforeach
        <a href="{{ route('catalog.favorites') }}" class="flex items-center border-b border-white/15 py-[18px] text-[26px] font-bold tracking-[-.02em]">Избранное
            <b class="js-fav-count ml-2.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-sunset text-[13px]" hidden>0</b>
            <x-icon name="arrowR" size="22" class="ml-auto" /></a>
    </nav>
    <div class="mt-auto flex flex-col gap-3 pt-8">
        <a href="{{ $c['phone_href'] }}" class="flex items-center gap-4 text-[30px] font-bold tracking-[-.03em]"><span class="grid size-[52px] place-items-center rounded-full bg-sunset"><x-icon name="phone" size="24" /></span>{{ $c['phone'] }}</a>
        <div class="flex flex-wrap gap-2.5">
            @foreach($c['messengers'] as $m)
                <a href="{{ $m['url'] }}" class="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-white/10 pl-3.5 pr-[22px] text-sm font-bold"><x-icon :name="$m['icon']" size="22" />{{ $m['title'] }}</a>
            @endforeach
        </div>
        <button type="button" class="js-modal-open btn btn-primary" data-modal="consult">Получить консультацию</button>
    </div>
</div>
