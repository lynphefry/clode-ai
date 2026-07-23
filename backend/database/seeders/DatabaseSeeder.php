<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vendor;
use App\Models\Venue;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin',
            'email' => 'admin@ensemble.ai',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Demo Planner',
            'email' => 'demo@ensemble.ai',
            'password' => Hash::make('password'),
            'role' => 'user',
        ]);

        $venues = [
            ['name' => 'Karen Gardens', 'city' => 'Nairobi', 'capacity' => 250, 'price_min' => 4000, 'price_max' => 6500, 'rating' => 4.8, 'amenities' => ['Parking', 'Outdoor', 'Catering kitchen']],
            ['name' => 'Sarit Expo', 'city' => 'Nairobi', 'capacity' => 800, 'price_min' => 8000, 'price_max' => 15000, 'rating' => 4.6, 'amenities' => ['AV equipment', 'Breakout rooms']],
            ['name' => 'The Alchemist', 'city' => 'Nairobi', 'capacity' => 300, 'price_min' => 2500, 'price_max' => 4500, 'rating' => 4.5, 'amenities' => ['Bar', 'Live stage']],
            ['name' => 'Two Rivers Hall', 'city' => 'Nairobi', 'capacity' => 500, 'price_min' => 5000, 'price_max' => 9000, 'rating' => 4.7, 'amenities' => ['Parking', 'Rooftop']],
        ];
        foreach ($venues as $v) Venue::create($v);

        $vendors = [
            ['name' => 'Lens & Light Photography', 'category' => 'Photographer', 'city' => 'Nairobi', 'price_tier' => '$$$', 'rating' => 4.9],
            ['name' => 'Frame & Focus', 'category' => 'Photographer', 'city' => 'Nairobi', 'price_tier' => '$$', 'rating' => 4.5],
            ['name' => 'Savannah Catering Co.', 'category' => 'Caterer', 'city' => 'Nairobi', 'price_tier' => '$$', 'rating' => 4.7],
            ['name' => 'Harvest Table Catering', 'category' => 'Caterer', 'city' => 'Nairobi', 'price_tier' => '$$$', 'rating' => 4.6],
            ['name' => 'Bloom Decor Studio', 'category' => 'Decorator', 'city' => 'Nairobi', 'price_tier' => '$$', 'rating' => 4.8],
            ['name' => 'Petal & Stem', 'category' => 'Decorator', 'city' => 'Nairobi', 'price_tier' => '$', 'rating' => 4.4],
        ];
        foreach ($vendors as $v) Vendor::create($v);
    }
}
