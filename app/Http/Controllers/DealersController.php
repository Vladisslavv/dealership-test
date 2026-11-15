<?php

namespace App\Http\Controllers;

use App\Http\Requests\DealerFormRequest;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;

class DealersController extends Controller
{
    /** Dealers main page */
    public function index(Request $request)
    {
        $dealers = Dealer::query()
            ->with(['manufacturers'])
            ->withCount('cars')
            ->when($request->country, fn ($query, $country) => $query->where('country', $country))
            ->when($request->city, fn ($query, $city) => $query->where('city', $city))
            ->when($request->manufacturer_id, function ($query, $manufacturerId) {
                $query->whereHas('manufacturers', function ($query) use ($manufacturerId) {
                    $query->where('manufacturers.id', $manufacturerId);
                });
            })
            ->paginate(10)
            ->withQueryString();

        $manufacturers = Manufacturer::select('id', 'name')->get();

        return Inertia::render('dealers/index', [
            'dealers' => $dealers,
            'manufacturers' => $manufacturers,
            'cities' => config('dealers.cities'),
            'countries' => config('dealers.countries'),
            'initialFilters' => $request->only([
                'country',
                'city',
                'manufacturer_id',
            ]),
        ]);
    }

    /** Return view for one car entity */
    public function show(Dealer $dealer)
    {
        $dealer->load(['manufacturers'])->loadCount('cars');

        return Inertia::render('dealers/show', [
            'dealer' => $dealer,
        ]);
    }

    /** Return view for creating new dealer */
    public function create()
    {
        return Inertia::render('dealers/create', [
            'cities' => config('dealers.cities'),
            'countries' => config('dealers.countries'),
        ]);
    }

    /** Create new dealer */
    public function store(DealerFormRequest $request)
    {
        Dealer::create($request->validated());

        return Redirect::route('dealers.index');
    }

    /** Return view for editing dealer */
    public function edit(Dealer $dealer)
    {
        return Inertia::render('dealers/edit', [
            'dealer' => $dealer,
            'cities' => config('dealers.cities'),
            'countries' => config('dealers.countries'),
        ]);
    }

    /** Update dealer */
    public function update(DealerFormRequest $request, Dealer $dealer)
    {
        $dealer->update($request->validated());

        return redirect()->route('dealers.index');
    }

    /** Delete car */
    public function destroy(Dealer $dealer)
    {
        $dealer->delete();
        return redirect()->route('dealers.index');
    }
}
