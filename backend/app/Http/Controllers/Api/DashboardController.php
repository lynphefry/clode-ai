<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\Agents\EventManagerAgent;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __construct(protected EventManagerAgent $manager) {}

    public function summary(Request $request)
    {
        $events = $request->user()->events()->with('venue')->latest()->get();
        $stats = $this->manager->dashboardSummary($events);

        $totalGuests = $events->sum(fn ($e) => $e->guests()->count());
        $confirmed = $events->sum(fn ($e) => $e->guests()->where('rsvp_status', 'Confirmed')->count());

        return response()->json([
            'stats' => [
                'active_events' => $stats['active_events'],
                'total_budget' => $stats['total_budget'],
                'guests_invited' => $totalGuests,
                'rsvp_rate' => $totalGuests ? round(($confirmed / $totalGuests) * 100).'%' : '0%',
            ],
            'events' => $events->map(fn ($e) => [
                'id' => $e->id,
                'name' => $e->name,
                'type' => $e->type,
                'status' => $e->status,
                'date' => $e->date?->format('M j, Y'),
                'venue' => $e->venue?->name ?? 'Not yet booked',
                'guests' => $e->guest_count,
                'budget' => (float) $e->budget_ceiling,
            ]),
        ]);
    }
}
