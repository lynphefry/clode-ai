<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Agents\VenueAgent;
use Illuminate\Http\Request;

class VenueController extends Controller
{
    public function __construct(protected VenueAgent $venueAgent) {}

    public function index(Request $request)
    {
        $city = $request->query('city');
        $guests = (int) $request->query('guests', 0);
        $maxPrice = $request->query('max_price');

        $venues = $city
            ? $this->venueAgent->findVenues($city, $guests, $maxPrice ? (float) $maxPrice : null)
            : \App\Models\Venue::orderByDesc('rating')->limit(20)->get()->toArray();

        return response()->json($this->venueAgent->comparePrices($venues));
    }
}
