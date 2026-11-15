<?php

namespace App\Http\Controllers;

use App\Http\Requests\ManufacturerAttachDealerRequest;
use App\Http\Requests\ManufacturerFormRequest;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;

class ManufacturersController extends Controller
{
    /** Manufacturers main page */
    public function index(Request $request)
    {
        $manufacturers = Manufacturer::query()
            ->with('dealers')
            ->when($request->country, fn ($query, $country) => $query->where('country', $country))
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('manufacturers/index', [
            'manufacturers' => $manufacturers,
            'countries' => config('manufacturers.countries'),
            'initialFilters' => $request->only([
                'country',
            ]),
        ]);
    }

    /** Return view for one manufacturer entity */
    public function show(Manufacturer $manufacturer)
    {
        $manufacturer->load('dealers');

        return Inertia::render('manufacturers/show', [
            'manufacturer' => $manufacturer,
        ]);
    }

    /** Return view for creating new manufacturer */
    public function create()
    {
        return Inertia::render('manufacturers/create', [
            'countries' => config('manufacturers.countries'),
        ]);
    }

    /** Create new manufacturer */
    public function store(ManufacturerFormRequest $request)
    {
        Manufacturer::create($request->validated());

        return Redirect::route('manufacturers.index');
    }

    /** Return view for editing manufacturer */
    public function edit(Manufacturer $manufacturer)
    {
        return Inertia::render('manufacturers/edit', [
            'manufacturer' => $manufacturer,
            'countries' => config('manufacturers.countries'),
        ]);
    }

    /** Update manufacturer */
    public function update(ManufacturerFormRequest $request, Manufacturer $manufacturer)
    {
        $manufacturer->update($request->validated());

        return redirect()->route('manufacturers.index');
    }

    /** Delete manufacturer */
    public function destroy(Manufacturer $manufacturer)
    {
        $manufacturer->delete();

        return redirect()->route('manufacturers.index');
    }

    /** Attach dealer view */
    public function attachDealerView(Manufacturer $manufacturer)
    {

        $dealers = Dealer::whereDoesntHave('manufacturers', function ($query) use ($manufacturer) {
            $query->where('manufacturers.id', $manufacturer['id']);
        })->get();

        return Inertia::render('manufacturers/attach-dealer', [
            'manufacturer' => $manufacturer,
            'dealers' => $dealers,
        ]);
    }

    /** Attach dealer to manufacturer */
    public function attachDealer(ManufacturerAttachDealerRequest $request, Manufacturer $manufacturer)
    {
        $manufacturer->dealers()->syncWithoutDetaching($request->validated());

        return redirect()->route('manufacturers.index');
    }
}
