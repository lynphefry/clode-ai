<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vendor extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'category', 'city', 'price_tier', 'rating', 'contact_email', 'contact_phone', 'description',
    ];

    protected $casts = ['rating' => 'float'];

    public function reviews()
    {
        return $this->hasMany(VendorReview::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
