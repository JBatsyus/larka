{{-- Шапка секции: надзаголовок + заголовок слева, лид справа (на десктопе) --}}
<div class="mb-7 grid gap-4 md:mb-9 xl:mb-14 xl:grid-cols-[1.1fr_.9fr] xl:items-end xl:gap-16">
    <div>
        <p class="eyebrow">{{ $eyebrow }}</p>
        <h2 class="h2">{{ $title }}</h2>
        {{ $slot ?? '' }}
    </div>
    @isset($lead)<p class="lead !mt-0">{{ $lead }}</p>@endisset
</div>
