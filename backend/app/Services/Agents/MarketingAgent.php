<?php

namespace App\Services\Agents;

use App\Models\Event;
use App\Models\MarketingPost;

/**
 * Marketing Agent
 * - Creates social media posts
 * - Generates poster copy/briefs (actual image generation would call an
 *   external image API — left as a hook)
 * - Suggests hashtags
 */
class MarketingAgent extends BaseAgent
{
    public function key(): string { return 'marketing'; }
    public function label(): string { return 'Marketing Agent'; }

    public function draftPost(Event $event, string $platform = 'Instagram'): string
    {
        return match ($platform) {
            'LinkedIn' => "We're excited to host {$event->name} on {$event->date?->format('F j, Y')} in {$event->city}. Join us.",
            default => "✨ Save the date! {$event->name} is happening {$event->date?->format('F j, Y')} in {$event->city}. Can't wait to celebrate with you.",
        };
    }

    public function suggestHashtags(Event $event): array
    {
        $base = strtolower(str_replace(' ', '', $event->type));
        return [
            "#{$base}",
            '#'.strtolower(str_replace(' ', '', $event->city)),
            '#eventplanning',
            '#ensembleai',
            '#'.strtolower(str_replace(' ', '', $event->name)),
        ];
    }

    public function posterBrief(Event $event): string
    {
        return "Poster brief: elegant layout for a {$event->type} named '{$event->name}', date {$event->date?->format('F j, Y')}, location {$event->city}. Include RSVP call to action.";
    }

    public function createPost(Event $event, string $platform = 'Instagram'): MarketingPost
    {
        return MarketingPost::create([
            'event_id' => $event->id,
            'platform' => $platform,
            'content' => $this->draftPost($event, $platform),
            'hashtags' => $this->suggestHashtags($event),
            'status' => 'draft',
        ]);
    }
}
