<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Agents\ScheduleAgent;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    public function __construct(protected ScheduleAgent $scheduleAgent) {}

    public function index(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        return response()->json($event->scheduleItems()->orderBy('starts_at')->get());
    }

    public function store(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        $data = $request->validate([
            'title' => 'required|string',
            'starts_at' => 'required|date',
            'ends_at' => 'required|date|after:starts_at',
            'owner' => 'nullable|string',
        ]);

        $item = $this->scheduleAgent->addItem($event, $data['title'], new \DateTime($data['starts_at']), new \DateTime($data['ends_at']), $data['owner'] ?? null);

        return response()->json($item, 201);
    }
}
