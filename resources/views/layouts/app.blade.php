<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Культура традиций — жилой квартал в Хабаровске')</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="@yield('body_class')">
    @include('partials.header', ['onHero' => $onHero ?? false])

    <main>
        @yield('content')
    </main>

    @include('partials.footer')
    @include('partials.menu')
    @include('partials.modal-consult')
    @stack('end')
</body>
</html>
