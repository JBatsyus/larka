@php($c = config('landing'))
{{-- Шапка. На первом экране прозрачная и белая (data-on-hero), при прокрутке становится светлой — js-header --}}
<header class="js-header group/h fixed inset-x-0 top-0 z-50 flex h-16 items-center border-b transition-colors md:h-[76px] xl:h-[88px]
    {{ $onHero ? 'is-on-hero border-white/20 text-white' : 'border-bark/10 bg-linen/95 text-night backdrop-blur' }}
    [&.is-scrolled]:border-bark/10 [&.is-scrolled]:bg-linen/95 [&.is-scrolled]:text-night [&.is-scrolled]:backdrop-blur"
    @if($onHero) data-on-hero @endif>
    <div class="wrap flex items-center gap-3 xl:gap-10">
        <a href="{{ route('home') }}" class="shrink-0" aria-label="Культура традиций — на главную">
            <x-logo-full class="h-8 w-auto md:h-8 xl:h-[46px]" />
        </a>

        <nav class="ml-auto hidden gap-9 xl:flex">
            @foreach($c['menu'] as $item)
                <a href="{{ $item['url'] }}" @class(['text-base font-semibold hover:text-sunset', 'text-sunset' => request()->is(ltrim($item['url'], '/'))])>{{ $item['title'] }}</a>
            @endforeach
        </nav>

        <a href="{{ route('catalog.favorites') }}" class="relative ml-auto flex size-11 shrink-0 items-center justify-center gap-2 rounded-full border border-bark/10 bg-white text-[15px] font-semibold text-bark shadow-small md:h-11 md:w-auto md:px-4 xl:ml-0">
            <x-icon name="heart" size="20" class="text-sunset" />
            <span class="hidden md:inline">Избранное</span>
            <b class="js-fav-count absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sunset px-1.5 text-[11px] text-white md:static md:h-6 md:min-w-6 md:text-[13px]" hidden>0</b>
        </a>

        <a href="{{ $c['phone_href'] }}" class="grid size-11 shrink-0 place-items-center rounded-full bg-sunset text-white xl:flex xl:size-auto xl:gap-2 xl:bg-transparent xl:text-[17px] xl:font-bold xl:text-current">
            <x-icon name="phone" size="20" />
            <span class="hidden xl:inline">{{ $c['phone'] }}</span>
        </a>

        <button type="button" class="js-modal-open btn btn-primary btn-sm hidden xl:inline-flex" data-modal="consult">Получить консультацию</button>

        <button type="button" class="js-menu-open grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-current xl:hidden" aria-label="Меню">
            <x-icon name="menu" size="22" />
        </button>
    </div>
</header>
