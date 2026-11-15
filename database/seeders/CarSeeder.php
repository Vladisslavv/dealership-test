<?php

namespace Database\Seeders;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cars = [
            ['model' => 'X5', 'size' => 'SUV', 'color' => 'Black', 'fuel' => 'Diesel'],
            ['model' => 'C-Class', 'size' => 'Medium', 'color' => 'White', 'fuel' => 'Petrol'],
            ['model' => 'A6', 'size' => 'Large', 'color' => 'Silver', 'fuel' => 'Diesel'],
            ['model' => 'Tiguan', 'size' => 'SUV', 'color' => 'Blue', 'fuel' => 'Petrol'],
            ['model' => '911 Carrera', 'size' => 'Medium', 'color' => 'Red', 'fuel' => 'Petrol'],
            ['model' => 'Corolla', 'size' => 'Medium', 'color' => 'White', 'fuel' => 'Hybrid'],
            ['model' => 'Civic', 'size' => 'Medium', 'color' => 'Black', 'fuel' => 'Petrol'],
            ['model' => 'Qashqai', 'size' => 'SUV', 'color' => 'Grey', 'fuel' => 'Petrol'],
            ['model' => 'CX-5', 'size' => 'SUV', 'color' => 'Red', 'fuel' => 'Diesel'],
            ['model' => 'Tucson', 'size' => 'SUV', 'color' => 'White', 'fuel' => 'Hybrid'],
            ['model' => 'Sportage', 'size' => 'SUV', 'color' => 'Blue', 'fuel' => 'Diesel'],
            ['model' => 'Mustang', 'size' => 'Large', 'color' => 'Red', 'fuel' => 'Petrol'],
            ['model' => 'Camaro', 'size' => 'Large', 'color' => 'Black', 'fuel' => 'Petrol'],
            ['model' => 'Model 3', 'size' => 'Medium', 'color' => 'White', 'fuel' => 'Electric'],
            ['model' => 'Wrangler', 'size' => 'SUV', 'color' => 'Green', 'fuel' => 'Petrol'],
            ['model' => 'XC60', 'size' => 'SUV', 'color' => 'Silver', 'fuel' => 'Hybrid'],
            ['model' => 'Clio', 'size' => 'Small', 'color' => 'Blue', 'fuel' => 'Petrol'],
            ['model' => '3008', 'size' => 'SUV', 'color' => 'Grey', 'fuel' => 'Diesel'],
            ['model' => '488 GTB', 'size' => 'Medium', 'color' => 'Red', 'fuel' => 'Petrol'],
            ['model' => '500', 'size' => 'Small', 'color' => 'Yellow', 'fuel' => 'Petrol'],
        ];

        $dealers = Dealer::orderBy('id')->get();
        $manufacturers = Manufacturer::orderBy('id')->get();

        foreach ($cars as $index => $data) {
            $dealer = $dealers[$index];
            $manufacturer = $manufacturers[$index];

            Car::updateOrCreate(
                [
                    'dealer_id' => $dealer->id,
                    'manufacturer_id' => $manufacturer->id,
                    'model' => $data['model'],
                ],
                [
                    'size' => $data['size'],
                    'color' => $data['color'],
                    'fuel' => $data['fuel'],
                ]
            );
        }
    }
}
