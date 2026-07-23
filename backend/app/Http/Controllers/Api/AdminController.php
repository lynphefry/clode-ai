<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\User;
use App\Services\Agents\AdminAgent;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function __construct(protected AdminAgent $adminAgent) {}

    public function stats()
    {
        return response()->json($this->adminAgent->platformStats());
    }

    public function users()
    {
        return response()->json(User::withCount('events')->latest()->get());
    }

    public function setUserStatus(Request $request, User $user)
    {
        $data = $request->validate(['status' => 'required|in:active,suspended']);
        return response()->json($this->adminAgent->setUserStatus($user, $data['status']));
    }

    public function bookings()
    {
        return response()->json(Booking::with(['event', 'vendor'])->latest()->get());
    }

    public function reviewBooking(Request $request, Booking $booking)
    {
        $data = $request->validate(['status' => 'required|in:Pending review,Approved,Rejected']);
        return response()->json($this->adminAgent->reviewBooking($booking, $data['status']));
    }
}
