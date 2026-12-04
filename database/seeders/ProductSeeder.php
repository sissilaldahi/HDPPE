<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            ['SAF001', 'Safety & Workwear', 'Safety', 'INDUSTRIAL PROTECTION', '/images/safety.webp', 'Protective equipment for demanding working environments.'],
            ['AUT001', 'Automotive Spare Parts', 'Automotive', 'AUTOMOTIVE SOLUTIONS', '/images/spare-parts.webp', 'Reliable components for vehicle maintenance and performance.'],
            ['TIR001', 'Performance Tires', 'Automotive', 'BUILT FOR THE ROAD', '/images/tires.webp', 'Tire solutions for everyday roads and challenging terrain.'],
            ['BAT001', 'Batteries', 'Industrial', 'POWER SOLUTIONS', '/images/batteries.webp', 'Dependable power for automotive and industrial applications.'],
            ['LUB001', 'Lubricants', 'Automotive', 'ENGINE PERFORMANCE', '/images/lubricants.webp', 'Lubrication solutions for engines and industrial equipment.'],
            ['FIL001', 'Generator Filters', 'Industrial', 'INDUSTRIAL ESSENTIALS', '/images/filters.webp', 'Filtration solutions for generator maintenance.'],
        ];

        foreach ($products as $product) {
            DB::table('products')->updateOrInsert(
                ['code' => $product[0]],
                [
                    'name' => $product[1],
                    'category' => $product[2],
                    'label' => $product[3],
                    'image' => $product[4],
                    'description' => $product[5],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }
}