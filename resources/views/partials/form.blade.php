{{-- Форма заявки. Отправку делает бэкенд (action / обработчик). JS только маскирует телефон: js-phone-mask --}}
@php($inputBg = $inputBg ?? 'bg-linen')
<form class="js-lead-form" method="post" action="#">
    @csrf
    <div @class(['grid gap-x-3.5', 'md:grid-cols-2' => empty($short)])>
        <div>
            <label class="label" for="f-name-{{ $short ?? 0 }}">Имя</label>
            <input id="f-name-{{ $short ?? 0 }}" name="name" class="input mb-[18px] {{ $inputBg }}" placeholder="Как к вам обращаться" value="{{ old('name') }}">
            @error('name')<p class="-mt-3 mb-3 text-sm text-sunset">{{ $message }}</p>@enderror
        </div>
        <div>
            <label class="label" for="f-phone-{{ $short ?? 0 }}">Телефон</label>
            <input id="f-phone-{{ $short ?? 0 }}" name="phone" type="tel" class="js-phone-mask input mb-[18px] {{ $inputBg }}" placeholder="+7 (___) ___-__-__" value="{{ old('phone') }}" required>
            @error('phone')<p class="-mt-3 mb-3 text-sm text-sunset">{{ $message }}</p>@enderror
        </div>
    </div>
    @empty($short)
        <label class="label" for="f-topic">Интересует</label>
        <select id="f-topic" name="topic" class="input mb-[18px] appearance-none">
            <option>Консультация по проекту</option>
            <option>Подбор квартиры</option>
            <option>Ипотека</option>
            <option>Запись на просмотр</option>
        </select>
        <label class="label" for="f-comment">Комментарий</label>
        <input id="f-comment" name="comment" class="input mb-[18px]" placeholder="Коротко ваша задача" value="{{ old('comment') }}">
    @endempty
    <label class="mb-6 mt-1.5 flex cursor-pointer items-start gap-3 text-sm text-graphite">
        <input type="checkbox" name="agree" value="1" class="peer sr-only" checked required>
        <span class="grid size-[22px] shrink-0 place-items-center rounded-[7px] border border-bark/20 bg-white text-transparent peer-checked:border-sunset peer-checked:bg-sunset peer-checked:text-white"><x-icon name="check" size="16" /></span>
        <span>Согласен на <a href="{{ config('landing.consent_url') }}" class="underline">обработку персональных данных</a>{{ empty($short) ? ' и получение информации о проекте' : '' }}</span>
    </label>
    <button type="submit" class="btn btn-primary w-full md:w-full">{{ $button ?? 'Отправить заявку' }}</button>
</form>
