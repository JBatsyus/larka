<?php

use App\Http\Controllers\CatalogController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'landing.index')->name('home');

Route::get('/catalog', [CatalogController::class, 'index'])->name('catalog');
Route::get('/catalog/favorites', [CatalogController::class, 'favorites'])->name('catalog.favorites');

// AJAX каталога: JSON со списком квартир по фильтрам
Route::get('/api/flats', [CatalogController::class, 'flats'])->name('api.flats');
