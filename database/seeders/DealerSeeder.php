<?php

namespace Database\Seeders;

use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Database\Seeder;

class DealerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $dealers = [
            ['name' => 'Auto Premium', 'city' => 'Kyiv', 'country' => 'Ukraine', 'employees_amount' => 25],
            ['name' => 'Car House', 'city' => 'Lviv', 'country' => 'Ukraine', 'employees_amount' => 15],
            ['name' => 'Motor World', 'city' => 'Warsaw', 'country' => 'Poland', 'employees_amount' => 30],
            ['name' => 'Auto Center', 'city' => 'Berlin', 'country' => 'Germany', 'employees_amount' => 45],
            ['name' => 'Drive Motors', 'city' => 'Munich', 'country' => 'Germany', 'employees_amount' => 20],
            ['name' => 'City Cars', 'city' => 'Paris', 'country' => 'France', 'employees_amount' => 18],
            ['name' => 'Elite Motors', 'city' => 'Lyon', 'country' => 'France', 'employees_amount' => 22],
            ['name' => 'Auto Gallery', 'city' => 'Rome', 'country' => 'Italy', 'employees_amount' => 35],
            ['name' => 'Speed Cars', 'city' => 'Milan', 'country' => 'Italy', 'employees_amount' => 28],
            ['name' => 'Nordic Motors', 'city' => 'Stockholm', 'country' => 'Sweden', 'employees_amount' => 16],
            ['name' => 'Car Point', 'city' => 'Oslo', 'country' => 'Norway', 'employees_amount' => 12],
            ['name' => 'Auto Trade', 'city' => 'Madrid', 'country' => 'Spain', 'employees_amount' => 24],
            ['name' => 'Premium Drive', 'city' => 'Barcelona', 'country' => 'Spain', 'employees_amount' => 32],
            ['name' => 'Motor City', 'city' => 'Prague', 'country' => 'Czech Republic', 'employees_amount' => 19],
            ['name' => 'Car Market', 'city' => 'Vienna', 'country' => 'Austria', 'employees_amount' => 21],
            ['name' => 'Auto Zone', 'city' => 'Tokyo', 'country' => 'Japan', 'employees_amount' => 50],
            ['name' => 'Fast Motors', 'city' => 'Osaka', 'country' => 'Japan', 'employees_amount' => 27],
            ['name' => 'American Cars', 'city' => 'New York', 'country' => 'USA', 'employees_amount' => 40],
            ['name' => 'West Coast Motors', 'city' => 'Los Angeles', 'country' => 'USA', 'employees_amount' => 33],
            ['name' => 'Future Auto', 'city' => 'Seoul', 'country' => 'South Korea', 'employees_amount' => 29],
        ];

        $manufacturerIds = Manufacturer::orderBy('id')
            ->pluck('id')
            ->values();

        foreach ($dealers as $index => $data) {
            $dealer = Dealer::updateOrCreate(
                ['name' => $data['name']],
                [
                    'city' => $data['city'],
                    'country' => $data['country'],
                    'employees_amount' => $data['employees_amount'],
                ]
            );

            // Associate each dealer with three manufacturers.
            $ids = collect([
                $index % 20,
                ($index + 1) % 20,
                ($index + 2) % 20,
            ])->map(fn ($i) => $manufacturerIds[$i])->all();

            $dealer->manufacturers()->syncWithoutDetaching($ids);
        }
    }
}
