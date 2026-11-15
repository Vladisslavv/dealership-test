<?php

use App\Http\Controllers\CarsController;
use App\Http\Controllers\DealersController;
use App\Http\Controllers\ManufacturersController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

// Route::middleware(['auth', 'verified'])->group(function () {
//    Route::inertia('dashboard', 'dashboard')->name('dashboard');
// });

Route::get('cars', [CarsController::class, 'index'])->name('cars.index');
Route::get('cars/create', [CarsController::class, 'create'])->name('cars.create');
Route::get('cars/{car}', [CarsController::class, 'show'])->name('cars.show');
Route::post('cars', [CarsController::class, 'store'])->name('cars.store');
Route::get('cars/{car}/edit', [CarsController::class, 'edit'])->name('cars.edit');
Route::patch('cars/{car}', [CarsController::class, 'update'])->name('cars.update');
Route::delete('cars/{car}', [CarsController::class, 'destroy'])->name('cars.destroy');

Route::get('dealers', [DealersController::class, 'index'])->name('dealers.index');
Route::get('dealers/create', [DealersController::class, 'create'])->name('dealers.create');
Route::get('dealers/{dealer}', [DealersController::class, 'show'])->name('dealers.show');
Route::post('dealers', [DealersController::class, 'store'])->name('dealers.store');
Route::get('dealers/{dealer}/edit', [DealersController::class, 'edit'])->name('dealers.edit');
Route::patch('dealers/{dealer}', [DealersController::class, 'update'])->name('dealers.update');
Route::delete('dealers/{dealer}', [DealersController::class, 'destroy'])->name('dealers.destroy');

Route::get('manufacturers', [ManufacturersController::class, 'index'])->name('manufacturers.index');
Route::get('manufacturers/create', [ManufacturersController::class, 'create'])->name('manufacturers.create');
Route::get('manufacturers/{manufacturer}', [ManufacturersController::class, 'show'])->name('manufacturers.show');
Route::post('manufacturers', [ManufacturersController::class, 'store'])->name('manufacturers.store');
Route::get('manufacturers/{manufacturer}/edit', [ManufacturersController::class, 'edit'])->name('manufacturers.edit');
Route::patch('manufacturers/{manufacturer}', [ManufacturersController::class, 'update'])->name('manufacturers.update');
Route::delete('manufacturers/{manufacturer}', [ManufacturersController::class, 'destroy'])->name('manufacturers.destroy');
Route::get('manufacturers/{manufacturer}/dealers', [ManufacturersController::class, 'attachDealerView'])->name('manufacturers.attach');
Route::post('manufacturers/{manufacturer}/dealers', [ManufacturersController::class, 'attachDealer'])->name('manufacturers.attachDealer');

require __DIR__.'/settings.php';
