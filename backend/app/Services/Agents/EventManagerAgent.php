<?php

namespace App\Services\Agents;

use App\Models\Event;

/**
 * Event Manager Agent (Main Agent)
 *
 * Owns the event brief and delegates work to the specialist sub-agents:
 * Venue, Budget, Vendor, Invitation, Schedule, Marketing, Analytics.
 * The `planEvent` method is the primary orchestration entry point used
 * when a user submits the "Create Event" brief.
 */
class EventManagerAgent extends BaseAgent
{
    public function __construct(
        protected VenueAgent $venueAgent,
        protected BudgetAgent $budgetAgent,
        protected VendorAgent $vendorAgent,
        protected InvitationAgent $invitationAgent,
        protected ScheduleAgent $scheduleAgent,
        protected MarketingAgent $marketingAgent,
        protected AnalyticsAgent $analyticsAgent,
    ) {}

    public function key(): string { return 'manager'; }
    public function label(): string { return 'Event Manager Agent'; }

    /**
     * Dispatches the newly created event across the sub-agent network and
     * returns a consolidated plan. This is intentionally synchronous and
     * fast for the demo flow; in production, long-running steps (vendor
     * outreach, image generation) would be queued jobs reported back
     * via websockets/polling.
     */
    public function planEvent(Event $event): array
    {
        $trace = [$this->trace('dispatch', ['event_id' => $event->id])];

        // 1. Venue Agent
        $venue = $this->venueAgent->recommend($event->city, $event->guest_count, (float) $event->budget_ceiling);
        $trace[] = $this->venueAgent->key();

        // 2. Budget Agent — seed category allocation from the ceiling
        $allocation = $this->budgetAgent->allocate((float) $event->budget_ceiling);
        foreach ($allocation as $row) {
            $event->budgetItems()->updateOrCreate(
                ['category' => $row['category']],
                ['planned_amount' => $row['planned_amount']]
            );
        }
        $budgetReport = $this->budgetAgent->report($event->fresh(['budgetItems']));

        // 3. Vendor Agent
        $vendors = $this->vendorAgent->shortlist($event->city);

        // 4. Schedule Agent
        $timeline = $this->scheduleAgent->defaultTimeline($event);

        return [
            'venue' => $venue,
            'budget' => [
                'estimated_total' => $budgetReport['planned_total'],
                'status' => $budgetReport['within_ceiling'] ? 'Within ceiling' : 'Over ceiling',
            ],
            'vendors' => $vendors,
            'timeline' => $timeline,
            'trace' => $trace,
        ];
    }

    /** Assembles cross-agent data for the main dashboard summary card */
    public function dashboardSummary(iterable $events): array
    {
        $events = collect($events);

        return [
            'active_events' => $events->whereNotIn('status', ['Completed', 'Cancelled'])->count(),
            'total_budget' => $events->sum('budget_ceiling'),
            'guests_invited' => $events->sum(fn ($e) => $e->guests()->count()),
        ];
    }
}
