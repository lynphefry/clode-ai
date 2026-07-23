<?php

namespace App\Services\Agents;

use App\Models\Event;
use App\Models\Guest;
use App\Models\Invitation;
use Illuminate\Support\Facades\Log;

/**
 * Invitation Agent
 * - Creates invitation card copy
 * - Sends invitations via email / SMS (provider calls are stubbed with
 *   logging here; wire in Mail::/a real SMS client in production)
 * - Tracks RSVPs
 */
class InvitationAgent extends BaseAgent
{
    public function key(): string { return 'invitation'; }
    public function label(): string { return 'Invitation Agent'; }

    public function createCard(Event $event): string
    {
        return sprintf(
            "You're invited to %s\n%s · %s\nJoin us as we celebrate together.",
            $event->name,
            $event->date?->format('F j, Y'),
            $event->city
        );
    }

    public function sendEmail(Guest $guest, string $design): Invitation
    {
        // Production: dispatch a Mailable via Mail::to($guest->email)->send(...)
        Log::info('InvitationAgent: email queued', ['guest' => $guest->email]);

        return Invitation::create([
            'event_id' => $guest->event_id,
            'guest_id' => $guest->id,
            'channel' => 'email',
            'design' => $design,
            'status' => 'sent',
            'sent_at' => now(),
        ]);
    }

    public function sendSms(Guest $guest, string $design): Invitation
    {
        // Production: call the configured SMS_PROVIDER client here
        Log::info('InvitationAgent: sms queued', ['guest' => $guest->phone]);

        return Invitation::create([
            'event_id' => $guest->event_id,
            'guest_id' => $guest->id,
            'channel' => 'sms',
            'design' => $design,
            'status' => 'sent',
            'sent_at' => now(),
        ]);
    }

    public function trackRsvps(Event $event): array
    {
        $guests = $event->guests;
        $total = $guests->count();
        $confirmed = $guests->where('rsvp_status', 'Confirmed')->count();
        $declined = $guests->where('rsvp_status', 'Declined')->count();
        $pending = $total - $confirmed - $declined;

        return [
            'invited' => $total,
            'confirmed' => $confirmed,
            'declined' => $declined,
            'pending' => $pending,
            'response_rate' => $total ? round((($confirmed + $declined) / $total) * 100) : 0,
        ];
    }
}
