<?php

namespace App\Services\Agents;

use App\Models\Booking;
use App\Models\Event;
use App\Models\User;

/**
 * Admin Agent
 * - Manages platform users (activate/suspend)
 * - Reviews vendor bookings
 * - Generates platform-wide analytics for the Admin Dashboard
 */
class AdminAgent extends BaseAgent
{
    public function key(): string { return 'admin'; }
    public function label(): string { return 'Admin Agent'; }

    public function setUserStatus(User $user, string $status): User
    {
        $user->update(['status' => $status]);
        return $user;
    }

    public function reviewBooking(Booking $booking, string $status): Booking
    {
        $booking->update(['status' => $status]);
        return $booking;
    }

    public function platformStats(): array
    {
        return [
            'total_users' => User::count(),
            'active_events' => Event::whereIn('status', ['Planning', 'Confirmed', 'Invitations sent'])->count(),
            'pending_bookings' => Booking::where('status', 'Pending review')->count(),
        ];
    }
}
