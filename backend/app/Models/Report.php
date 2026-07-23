<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = [
        'event_id', 'guests_invited', 'guests_attended', 'total_spend',
        'budget_adherence', 'satisfaction_score', 'summary',
    ];

    protected $casts = [
        'total_spend' => 'decimal:2',
        'budget_adherence' => 'float',
        'satisfaction_score' => 'float',
    ];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
