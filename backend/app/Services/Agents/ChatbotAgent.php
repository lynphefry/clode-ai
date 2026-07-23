<?php

namespace App\Services\Agents;

/**
 * Concierge/Chatbot Agent — a lightweight intent router sitting in front
 * of the specialist agents. It inspects the user's message for keywords
 * and returns a canned-but-contextual reply naming the agent that would
 * handle the request, plus a short answer. Swap the `route` method for a
 * call to an LLM provider to make replies fully generative.
 */
class ChatbotAgent extends BaseAgent
{
    public function key(): string { return 'concierge'; }
    public function label(): string { return 'Concierge Agent'; }

    public function route(string $message): array
    {
        $m = strtolower($message);

        $rules = [
            'venue' => ['venue', 'hall', 'location', 'capacity'],
            'budget' => ['budget', 'cost', 'price', 'expensive', 'cheap'],
            'vendor' => ['photographer', 'caterer', 'decorator', 'vendor', 'catering'],
            'invitation' => ['invite', 'rsvp', 'invitation', 'sms', 'email'],
            'schedule' => ['schedule', 'timeline', 'conflict', 'reminder'],
            'marketing' => ['poster', 'hashtag', 'social', 'promote', 'marketing'],
            'analytics' => ['report', 'attendance', 'analytics', 'success'],
        ];

        foreach ($rules as $agent => $keywords) {
            foreach ($keywords as $kw) {
                if (str_contains($m, $kw)) {
                    return ['agent' => ucfirst($agent).' Agent', 'reply' => $this->replyFor($agent, $message)];
                }
            }
        }

        return [
            'agent' => 'Event Manager Agent',
            'reply' => "I can route that to the right specialist — try mentioning venue, budget, vendors, invitations, schedule, marketing or reports, and I'll bring in the agent that handles it.",
        ];
    }

    private function replyFor(string $agent, string $message): string
    {
        return match ($agent) {
            'venue' => 'The Venue Agent can shortlist halls by city and guest count, and compare pricing for you — head to Create Event to get a live shortlist.',
            'budget' => 'The Budget Agent tracks planned vs. actual spend per category and flags anything trending over your ceiling — check the Budget tab for the live report.',
            'vendor' => 'The Vendor Agent ranks photographers, caterers and decorators by verified rating — see the Vendor Marketplace to browse and request quotes.',
            'invitation' => 'The Invitation Agent sends email and SMS invites and tracks RSVPs in real time — the Guest Management tab shows current response rates.',
            'schedule' => 'The Schedule Agent builds your run-of-show and checks every new item against existing bookings to avoid conflicts.',
            'marketing' => 'The Marketing Agent can draft social posts, a poster brief, and hashtag suggestions for your event.',
            'analytics' => 'The Analytics Agent compiles attendance, spend and satisfaction into a report once your event wraps.',
            default => 'Happy to help — could you tell me a bit more about what you need?',
        };
    }
}
