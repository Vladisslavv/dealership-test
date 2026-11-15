<?php

namespace Database\Seeders;

use App\Models\Manufacturer;
use Illuminate\Database\Seeder;

class ManufacturerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $manufacturers = [
            ['name' => 'BMW', 'country' => 'Germany'],
            ['name' => 'Mercedes-Benz', 'country' => 'Germany'],
            ['name' => 'Audi', 'country' => 'Germany'],
            ['name' => 'Volkswagen', 'country' => 'Germany'],
            ['name' => 'Porsche', 'country' => 'Germany'],
            ['name' => 'Toyota', 'country' => 'Japan'],
            ['name' => 'Honda', 'country' => 'Japan'],
            ['name' => 'Nissan', 'country' => 'Japan'],
            ['name' => 'Mazda', 'country' => 'Japan'],
            ['name' => 'Hyundai', 'country' => 'South Korea'],
            ['name' => 'Kia', 'country' => 'South Korea'],
            ['name' => 'Ford', 'country' => 'USA'],
            ['name' => 'Chevrolet', 'country' => 'USA'],
            ['name' => 'Tesla', 'country' => 'USA'],
            ['name' => 'Jeep', 'country' => 'USA'],
            ['name' => 'Volvo', 'country' => 'Sweden'],
            ['name' => 'Renault', 'country' => 'France'],
            ['name' => 'Peugeot', 'country' => 'France'],
            ['name' => 'Ferrari', 'country' => 'Italy'],
            ['name' => 'Fiat', 'country' => 'Italy'],
        ];

        foreach ($manufacturers as $manufacturer) {
            Manufacturer::updateOrCreate(
                ['name' => $manufacturer['name']],
                ['country' => $manufacturer['country']]
            );
        }
    }
}
