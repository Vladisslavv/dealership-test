<?php

namespace App\Http\Controllers;

use App\Http\Requests\CarFormRequest;
use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CarsController extends Controller
{
    /** Cars main page */
    public function index(Request $request)
    {
        $cars = Car::query()
            ->with(['manufacturer', 'dealer'])
            ->when($request->manufacturer_id, fn ($query, $id) => $query->where('manufacturer_id', $id))
            ->when($request->dealer_id, fn ($query, $id) => $query->where('dealer_id', $id))
            ->when($request->size, fn ($query, $id) => $query->where('size', $id))
            ->when($request->color, fn ($query, $id) => $query->where('color', $id))
            ->when($request->fuel, fn ($query, $id) => $query->where('fuel', $id))
            ->paginate(10)
            ->withQueryString();
        $manufacturers = Manufacturer::select('id', 'name')->get();
        $dealers = Dealer::select('id', 'name')->get();

        return Inertia::render('cars/index', [
            'cars' => $cars,
            'manufacturers' => $manufacturers,
            'dealers' => $dealers,
            'colors' => config('cars.colors'),
            'sizes' => config('cars.sizes'),
            'fuel' => config('cars.fuel'),
            'initialFilters' => $request->only([
                'manufacturer_id',
                'dealer_id',
                'size',
                'color',
                'fuel',
            ]),
        ]);
    }

    /** Return view for one car entity */
    public function show(Car $car)
    {
        $car->load(['manufacturer', 'dealer']);

        return Inertia::render('cars/show', [
            'car' => $car,
        ]);
    }

    /** Return view for creating new car */
    public function create()
    {
        $manufacturers = Manufacturer::select('id', 'name')->get();
        $dealers = Dealer::select('id', 'name')->get();

        return Inertia::render('cars/create', [
            'sizes' => config('cars.sizes'),
            'colors' => config('cars.colors'),
            'fuel' => config('cars.fuel'),
            'manufacturers' => $manufacturers,
            'dealers' => $dealers,
        ]);
    }

    /** Create new car */
    public function store(CarFormRequest $request)
    {
        Car::create($request->validated());

        return redirect()->route('cars.index');
    }

    /** Return view for updating car */
    public function edit(Car $car)
    {
        $manufacturers = Manufacturer::select('id', 'name')->get();
        $dealers = Dealer::select('id', 'name')->get();

        return Inertia::render('cars/update', [
            'car' => $car,
            'sizes' => config('cars.sizes'),
            'colors' => config('cars.colors'),
            'fuel' => config('cars.fuel'),
            'manufacturers' => $manufacturers,
            'dealers' => $dealers,
        ]);
    }

    /** Update car */
    public function update(CarFormRequest $request, Car $car)
    {
        $car->update($request->validated());

        return redirect()->route('cars.index');
    }

    /** Delete car */
    public function destroy(Car $car)
    {
        $car->delete();

        return redirect()->route('cars.index');
    }
}
