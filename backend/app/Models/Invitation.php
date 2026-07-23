<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invitation extends Model
{
    protected $fillable = ['event_id', 'guest_id', 'channel', 'design', 'status', 'sent_at'];

    protected $casts = ['sent_at' => 'datetime'];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function guest()
    {
        return $this->belongsTo(Guest::class);
    }
}
