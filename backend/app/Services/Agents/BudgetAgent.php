<?php

namespace App\Services\Agents;

use App\Models\BudgetItem;
use App\Models\Event;

/**
 * Budget Agent
 * - Calculates total planned/actual costs for an event
 * - Suggests cheaper alternatives when a category is over budget
 * - Produces a structured budget report
 */
class BudgetAgent extends BaseAgent
{
    public function key(): string { return 'budget'; }
    public function label(): string { return 'Budget Agent'; }

    private array $defaultAllocation = [
        'Venue' => 0.35,
        'Catering' => 0.30,
        'Photography' => 0.12,
        'Decor & Flowers' => 0.13,
        'Invitations' => 0.03,
        'Contingency' => 0.07,
    ];

    /** Splits a total budget ceiling into a suggested category allocation */
    public function allocate(float $ceiling): array
    {
        $out = [];
        foreach ($this->defaultAllocation as $category => $pct) {
            $out[] = ['category' => $category, 'planned_amount' => round($ceiling * $pct, 2)];
        }
        return $out;
    }

    public function calculateTotals(Event $event): array
    {
        $items = $event->budgetItems;
        return [
            'planned_total' => (float) $items->sum('planned_amount'),
            'actual_total' => (float) $items->sum('actual_amount'),
        ];
    }

    public function suggestAlternatives(BudgetItem $item): array
    {
        if ($item->actual_amount <= $item->planned_amount) {
            return [];
        }

        $overage = $item->actual_amount - $item->planned_amount;

        return [
            "Request a revised quote from a mid-tier vendor in the {$item->category} category",
            'Reduce scope (e.g. shorter coverage hours, smaller floral footprint) to recover $'.number_format($overage, 2),
            'Reallocate from the Contingency line if remaining balance allows',
        ];
    }

    public function report(Event $event): array
    {
        $totals = $this->calculateTotals($event);
        $status = $totals['actual_total'] > $totals['planned_total'] ? 'Over budget' : 'Within budget';

        return [
            'planned_total' => $totals['planned_total'],
            'actual_total' => $totals['actual_total'],
            'variance' => $totals['actual_total'] - $totals['planned_total'],
            'status' => $status,
            'ceiling' => (float) $event->budget_ceiling,
            'within_ceiling' => $totals['actual_total'] <= (float) $event->budget_ceiling,
        ];
    }
}
