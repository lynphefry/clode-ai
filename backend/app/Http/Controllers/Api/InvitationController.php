<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Guest;
use App\Services\Agents\InvitationAgent;
use Illuminate\Http\Request;

class InvitationController extends Controller
{
    public function __construct(protected InvitationAgent $invitationAgent) {}

    public function guests(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        return response()->json([
            'guests' => $event->guests,
            'rsvp' => $this->invitationAgent->trackRsvps($event),
        ]);
    }

    public function addGuest(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        $data = $request->validate([
            'name' => 'required|string',
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
        ]);

        $guest = $event->guests()->create($data);
        return response()->json($guest, 201);
    }

    public function send(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        $data = $request->validate(['channel' => 'required|in:email,sms']);

        $design = $this->invitationAgent->createCard($event);
        $sent = [];

        foreach ($event->guests as $guest) {
            $sent[] = $data['channel'] === 'email'
                ? $this->invitationAgent->sendEmail($guest, $design)
                : $this->invitationAgent->sendSms($guest, $design);
        }

        $event->update(['status' => 'Invitations sent']);

        return response()->json(['sent' => count($sent), 'rsvp' => $this->invitationAgent->trackRsvps($event)]);
    }

    public function rsvp(Request $request, Guest $guest)
    {
        $data = $request->validate(['rsvp_status' => 'required|in:Pending,Confirmed,Declined']);
        $guest->update($data);
        return response()->json($guest);
    }
}
