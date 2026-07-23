<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Venue extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'city', 'capacity', 'price_min', 'price_max', 'rating', 'amenities',
    ];

    protected $casts = [
        'amenities' => 'array',
        'price_min' => 'decimal:2',
        'price_max' => 'decimal:2',
        'rating' => 'float',
    ];

    public function events()
    {
        return $this->hasMany(Event::class);
    }
}
