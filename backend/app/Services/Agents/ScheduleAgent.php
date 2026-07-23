<?php

namespace App\Services\Agents;

use App\Models\Event;
use App\Models\ScheduleItem;

/**
 * Schedule Agent
 * - Builds event timelines
 * - Sends reminders (stubbed — hook into a queued notification in production)
 * - Prevents scheduling conflicts by checking overlapping time windows
 */
class ScheduleAgent extends BaseAgent
{
    public function key(): string { return 'schedule'; }
    public function label(): string { return 'Schedule Agent'; }

    public function defaultTimeline(Event $event): array
    {
        return [
            'Venue confirmed by week 2',
            'Vendors booked by week 4',
            'Invitations sent by week 6',
            'Final headcount locked by week 8',
            'Run-of-show finalized 3 days before',
        ];
    }

    public function hasConflict(Event $event, \DateTimeInterface $start, \DateTimeInterface $end, ?int $excludeId = null): bool
    {
        return $event->scheduleItems()
            ->when($excludeId, fn ($q) => $q->where('id', '!=', $excludeId))
            ->where('starts_at', '<', $end)
            ->where('ends_at', '>', $start)
            ->exists();
    }

    public function addItem(Event $event, string $title, \DateTimeInterface $start, \DateTimeInterface $end, ?string $owner = null): ScheduleItem
    {
        $conflict = $this->hasConflict($event, $start, $end);

        return $event->scheduleItems()->create([
            'title' => $title,
            'starts_at' => $start,
            'ends_at' => $end,
            'owner' => $owner,
            'has_conflict' => $conflict,
        ]);
    }

    public function sendReminders(Event $event): int
    {
        // Production: queue a notification per upcoming schedule item
        return $event->scheduleItems()->where('starts_at', '>=', now())->count();
    }
}
