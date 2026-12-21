@php($c = config('landing'))
<footer class="bg-night pb-10 pt-16 text-white/75">
    <div class="wrap">
        <div class="grid grid-cols-2 gap-7 border-b border-white/10 pb-10 md:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1fr_1fr] xl:gap-10">
            <div class="col-span-2 md:col-span-3 xl:col-span-1">
                <a href="{{ route('home') }}" class="inline-block text-white" aria-label="Культура традиций"><x-logo-text class="h-[46px] w-auto xl:h-[60px]" /></a>
                <p class="mt-5 max-w-[360px] text-[15px]">Жилой квартал в Индустриальном районе Хабаровска. Застройщик ГК «ДА! Девелопмент».</p>
            </div>
            <div>
                <h5 class="mb-4 text-[13px] font-bold uppercase tracking-[.12em] text-white">Разделы</h5>
                @foreach($c['menu'] as $item)<a href="{{ $item['url'] }}" class="mb-2.5 block text-[15px] hover:text-white">{{ $item['title'] }}</a>@endforeach
            </div>
            <div>
                <h5 class="mb-4 text-[13px] font-bold uppercase tracking-[.12em] text-white">Документы</h5>
                @foreach($c['documents'] as $d)<a href="{{ $d['url'] }}" class="mb-2.5 flex items-center gap-2 text-[15px] hover:text-white"><x-icon name="doc" size="18" />{{ $d['title'] }}</a>@endforeach
            </div>
            <div class="col-span-2 md:col-span-1">
                <h5 class="mb-4 text-[13px] font-bold uppercase tracking-[.12em] text-white">Контакты</h5>
                <a href="{{ $c['phone_href'] }}" class="mb-2.5 block text-xl font-bold text-white">{{ $c['phone'] }}</a>
                <p class="mb-2.5 text-[15px]">ул. Тургенева, 26А</p>
                <p class="text-[15px]">{{ $c['site'] }}</p>
            </div>
        </div>
        <div class="flex flex-col gap-2.5 pt-7 text-[13px] text-white/50 md:flex-row md:justify-between md:gap-10">
            <p class="max-w-[1300px] whitespace-pre-line">{{ $c['legal'] }}</p>
            <a href="{{ $c['privacy_url'] }}" class="shrink-0 hover:text-white">Политика конфиденциальности</a>
        </div>
    </div>
</footer>
