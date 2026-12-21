# Культура традиций

Лендинг и каталог квартир. Исходники — вёрстка под Laravel 13. Для GitHub Pages собрана статическая версия в папке `docs/`.

Сайт: https://jbatsyus.github.io/larka/

## GitHub Pages

1. Репозиторий: `JBatsyus/larka`
2. Settings → Pages → Deploy from a branch → `main` → папка `/docs`
3. Адрес: https://jbatsyus.github.io/larka/

Пересобрать статику:

```bash
npm install
npm run build:pages
```

Локальный просмотр как на Pages:

```bash
npm run preview:pages
```

Откроется http://127.0.0.1:4173/larka/

## Локальный Laravel

Это не полный проект Laravel, а файлы поверх свежего Laravel 13.

```bash
composer create-project laravel/laravel kultura "^13.0"
# скопировать поверх app, config, resources, routes, public/images, storage/app/flats.json, package.json, vite.config.js
npm install
npm run dev
php artisan serve
```

Страницы Laravel: `/` лендинг, `/catalog` каталог, `/catalog/favorites` избранное, `/api/flats` JSON.
