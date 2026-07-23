<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Agents\EventManagerAgent;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function __construct(protected EventManagerAgent $manager) {}

    public function index(Request $request)
    {
        return response()->json($request->user()->events()->with('venue')->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:Wedding,Birthday,Conference,Graduation Party,Corporate Event,Concert',
            'date' => 'required|date',
            'guests' => 'required|integer|min:1',
            'budget' => 'required|numeric|min:0',
            'city' => 'required|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $event = $request->user()->events()->create([
            'name' => $data['name'],
            'type' => $data['type'],
            'date' => $data['date'],
            'guest_count' => $data['guests'],
            'budget_ceiling' => $data['budget'],
            'city' => $data['city'],
            'notes' => $data['notes'] ?? null,
            'status' => 'Planning',
        ]);

        $plan = $this->manager->planEvent($event);

        return response()->json(['event' => $event, 'plan' => $plan], 201);
    }

    public function show(Request $request, Event $event)
    {
        $this->authorizeOwner($request, $event);
        return response()->json($event->load(['venue', 'budgetItems', 'guests', 'scheduleItems', 'bookings.vendor', 'marketingPosts', 'report']));
    }

    public function update(Request $request, Event $event)
    {
        $this->authorizeOwner($request, $event);
        $event->update($request->only(['name', 'status', 'notes', 'budget_ceiling', 'guest_count']));
        return response()->json($event);
    }

    public function destroy(Request $request, Event $event)
    {
        $this->authorizeOwner($request, $event);
        $event->delete();
        return response()->json(['message' => 'Event deleted']);
    }

    private function authorizeOwner(Request $request, Event $event): void
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
    }
}
