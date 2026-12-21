{{-- Диапазон «от–до» + двойной ползунок. Поля name_from / name_to уходят в запрос --}}
<div class="js-range" data-min="{{ $min }}" data-max="{{ $max }}">
    <span class="mb-2.5 block text-sm font-semibold text-graphite">{{ $label }}</span>
    <div class="grid grid-cols-2 gap-1.5">
        <label class="flex h-[52px] items-center rounded-2xl bg-linen px-4 font-semibold"><small class="mr-1.5 font-medium text-graphite">от</small><input type="number" name="{{ $name }}_from" class="js-range-from w-full bg-transparent outline-none" placeholder="{{ $min }}" min="{{ $min }}" max="{{ $max }}" step="{{ $step }}"></label>
        <label class="flex h-[52px] items-center rounded-2xl bg-linen px-4 font-semibold"><small class="mr-1.5 font-medium text-graphite">до</small><input type="number" name="{{ $name }}_to" class="js-range-to w-full bg-transparent outline-none" placeholder="{{ $max }}" min="{{ $min }}" max="{{ $max }}" step="{{ $step }}"></label>
    </div>
    @empty($noSlider)
        <div class="relative mt-1 h-5">
            <i class="absolute inset-x-0 top-2 h-1 rounded bg-linen-deep"></i>
            <i class="js-range-fill absolute top-2 h-1 rounded bg-sunset" style="left:0;right:0"></i>
            <input type="range" class="js-range-a range-thumb absolute inset-0 h-5 w-full" min="{{ $min }}" max="{{ $max }}" step="{{ $step }}" value="{{ $min }}" aria-label="{{ $label }}: от">
            <input type="range" class="js-range-b range-thumb absolute inset-0 h-5 w-full" min="{{ $min }}" max="{{ $max }}" step="{{ $step }}" value="{{ $max }}" aria-label="{{ $label }}: до">
        </div>
    @endempty
</div>
