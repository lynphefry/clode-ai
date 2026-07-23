<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Guest extends Model
{
    protected $fillable = ['event_id', 'name', 'email', 'phone', 'rsvp_status', 'plus_ones'];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }

    public function invitations()
    {
        return $this->hasMany(Invitation::class);
    }
}
