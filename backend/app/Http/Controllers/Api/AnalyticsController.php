<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Agents\AnalyticsAgent;
use Illuminate\Http\Request;

class AnalyticsController extends Controller
{
    public function __construct(protected AnalyticsAgent $analyticsAgent) {}

    public function show(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);

        $report = $this->analyticsAgent->generateReport($event);

        return response()->json([
            'report' => $report,
            'attendance_rate' => $this->analyticsAgent->attendanceRate($event),
        ]);
    }

    public function overview(Request $request)
    {
        $events = $request->user()->events;

        return response()->json([
            'events' => $events->map(fn ($e) => [
                'event' => $e->name,
                'invited' => $e->guests()->count(),
                'attended' => $e->guests()->where('rsvp_status', 'Confirmed')->count(),
            ]),
        ]);
    }
}
