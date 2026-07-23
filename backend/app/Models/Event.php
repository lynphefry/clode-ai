<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'name', 'type', 'date', 'city', 'guest_count',
        'budget_ceiling', 'notes', 'status', 'venue_id',
    ];

    protected $casts = [
        'date' => 'date',
        'budget_ceiling' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function venue()
    {
        return $this->belongsTo(Venue::class);
    }

    public function budgetItems()
    {
        return $this->hasMany(BudgetItem::class);
    }

    public function guests()
    {
        return $this->hasMany(Guest::class);
    }

    public function scheduleItems()
    {
        return $this->hasMany(ScheduleItem::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function marketingPosts()
    {
        return $this->hasMany(MarketingPost::class);
    }

    public function report()
    {
        return $this->hasOne(Report::class);
    }
}
