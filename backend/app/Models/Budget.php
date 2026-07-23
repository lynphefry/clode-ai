<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Budget extends Model
{
    protected $fillable = ['event_id', 'planned_total', 'actual_total', 'status'];

    protected $casts = [
        'planned_total' => 'decimal:2',
        'actual_total' => 'decimal:2',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
