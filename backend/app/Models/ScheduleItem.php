<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ScheduleItem extends Model
{
    protected $fillable = ['event_id', 'title', 'starts_at', 'ends_at', 'owner', 'has_conflict'];

    protected $casts = [
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'has_conflict' => 'boolean',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
