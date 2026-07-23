<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MarketingPost extends Model
{
    protected $fillable = ['event_id', 'platform', 'content', 'hashtags', 'poster_url', 'status'];

    protected $casts = ['hashtags' => 'array'];

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
