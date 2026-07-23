<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use App\Models\VendorReview;
use App\Services\Agents\VendorAgent;
use Illuminate\Http\Request;

class VendorController extends Controller
{
    public function __construct(protected VendorAgent $vendorAgent) {}

    public function index(Request $request)
    {
        $category = $request->query('category');
        $city = $request->query('city');

        if ($category && $category !== 'All') {
            return response()->json($this->vendorAgent->find($category, $city));
        }

        return response()->json(Vendor::when($city, fn ($q) => $q->where('city', $city))->orderByDesc('rating')->get());
    }

    public function review(Request $request, Vendor $vendor)
    {
        $data = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string',
        ]);

        VendorReview::create([
            'vendor_id' => $vendor->id,
            'user_id' => $request->user()->id,
            'rating' => $data['rating'],
            'comment' => $data['comment'] ?? null,
        ]);

        $vendor->update(['rating' => $this->vendorAgent->rate($vendor)]);

        return response()->json($vendor->fresh());
    }
}
