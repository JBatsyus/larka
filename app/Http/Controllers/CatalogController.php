<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\View\View;

/**
 * Каталог квартир.
 * Сейчас квартиры берутся из тестового файла storage/app/flats.json.
 * Бэкенду достаточно заменить метод source() на выборку из БД / фида —
 * формат ответа /api/flats менять не нужно, на него завязан resources/js/modules/catalog.js.
 */
class CatalogController extends Controller
{
    private const PER_PAGE = 12;

    public function index(): View
    {
        $all = $this->source();

        return view('catalog.index', [
            'total' => $all->count(),
            'bounds' => [
                'price' => [floor($all->min('price') / 1e5) / 10, ceil($all->max('price') / 1e5) / 10],
                'area' => [floor($all->min('area')), ceil($all->max('area'))],
                'floor' => [(int) $all->min('floor'), (int) $all->max('floor')],
            ],
            'sections' => $all->pluck('entrance')->unique()->sort()->values(),
        ]);
    }

    public function favorites(): View
    {
        return view('catalog.favorites');
    }

    /**
     * GET /api/flats
     * Параметры: rooms[]=1&rooms[]=2, price_from, price_to (млн), area_from, area_to,
     * floor_from, floor_to, sections[]=, ids[]= (для избранного), sort=price_asc|price_desc|area_asc|area_desc, page
     */
    public function flats(Request $request): JsonResponse
    {
        $q = $this->source();

        if ($ids = $request->input('ids')) {
            $q = $q->whereIn('id', (array) $ids);
        }
        if ($rooms = $request->input('rooms')) {
            $q = $q->whereIn('room', array_map('strval', (array) $rooms));
        }
        if ($sections = $request->input('sections')) {
            $q = $q->whereIn('entrance', array_map('strval', (array) $sections));
        }
        foreach (['price' => 1e6, 'area' => 1, 'floor' => 1] as $field => $mul) {
            if ($request->filled("{$field}_from")) {
                $q = $q->filter(fn ($f) => $f[$field] >= (float) $request->input("{$field}_from") * $mul);
            }
            if ($request->filled("{$field}_to")) {
                $q = $q->filter(fn ($f) => $f[$field] <= (float) $request->input("{$field}_to") * $mul);
            }
        }

        [$field, $dir] = explode('_', $request->input('sort', 'price_asc')) + [1 => 'asc'];
        $q = $q->sortBy($field, SORT_REGULAR, $dir === 'desc')->values();

        $page = max(1, (int) $request->input('page', 1));
        $total = $q->count();

        return response()->json([
            'total' => $total,
            'page' => $page,
            'pages' => max(1, (int) ceil($total / self::PER_PAGE)),
            'items' => $request->filled('ids') ? $q : $q->forPage($page, self::PER_PAGE)->values(),
        ]);
    }

    /** Квартиры в едином формате, который ждёт фронт. */
    private function source(): Collection
    {
        $raw = json_decode(file_get_contents(storage_path('app/flats.json')), true);

        return collect($raw)->map(fn ($f) => [
            'id' => (string) $f['flat_id'],
            'room' => (string) $f['room'],
            'name' => 'Евро-'.$f['room'],
            'tag' => $f['room'].'Е',
            'area' => (float) $f['area'],
            'living_area' => (float) $f['living_area'],
            'floor' => (int) $f['floor'],
            'floors_total' => 25,
            'entrance' => (string) $f['entrance'],
            'apartment' => (string) $f['apartment'],
            'price' => (int) $f['price'],
            'deadline' => 'III кв. 2029',
            'finish' => 'Черновая',
            'img' => $f['img'],
            'promo' => in_array($f['apartment'], ['213', '462'], true),
        ]);
    }
}
