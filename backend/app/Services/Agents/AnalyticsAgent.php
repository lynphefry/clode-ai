<?php

namespace App\Services\Agents;

use App\Models\Event;
use App\Models\Report;

/**
 * Analytics Agent
 * - Generates post-event reports
 * - Tracks attendance vs. invited
 * - Measures event success (budget adherence + satisfaction)
 */
class AnalyticsAgent extends BaseAgent
{
    public function key(): string { return 'analytics'; }
    public function label(): string { return 'Analytics Agent'; }

    public function attendanceRate(Event $event): float
    {
        $invited = $event->guests()->count();
        $attended = $event->guests()->where('rsvp_status', 'Confirmed')->count();
        return $invited ? round(($attended / $invited) * 100, 1) : 0.0;
    }

    public function budgetAdherence(Event $event): float
    {
        $planned = (float) $event->budgetItems()->sum('planned_amount');
        $actual = (float) $event->budgetItems()->sum('actual_amount');
        if ($planned <= 0) return 100.0;
        return round(max(0, 100 - ((max(0, $actual - $planned) / $planned) * 100)), 1);
    }

    public function generateReport(Event $event, float $satisfactionScore = 4.5): Report
    {
        $invited = $event->guests()->count();
        $attended = $event->guests()->where('rsvp_status', 'Confirmed')->count();
        $spend = (float) $event->budgetItems()->sum('actual_amount');

        return Report::updateOrCreate(
            ['event_id' => $event->id],
            [
                'guests_invited' => $invited,
                'guests_attended' => $attended,
                'total_spend' => $spend,
                'budget_adherence' => $this->budgetAdherence($event),
                'satisfaction_score' => $satisfactionScore,
                'summary' => "{$attended} of {$invited} invited guests attended {$event->name}, spending \${$spend} against a \${$event->budget_ceiling} ceiling.",
            ]
        );
    }
}
