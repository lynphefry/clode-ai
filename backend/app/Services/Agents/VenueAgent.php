<?php

namespace App\Services\Agents;

use App\Models\Venue;

/**
 * Venue Agent
 * - Finds venues matching city/date
 * - Checks capacity against guest count
 * - Compares prices against the budget ceiling
 */
class VenueAgent extends BaseAgent
{
    public function key(): string { return 'venue'; }
    public function label(): string { return 'Venue Agent'; }

    public function findVenues(string $city, int $guestCount, ?float $maxPrice = null): array
    {
        $query = Venue::query()
            ->where('city', $city)
            ->where('capacity', '>=', $guestCount)
            ->orderByDesc('rating');

        if ($maxPrice) {
            $query->where('price_min', '<=', $maxPrice);
        }

        return $query->limit(10)->get()->toArray();
    }

    public function checkCapacity(Venue $venue, int $guestCount): bool
    {
        return $venue->capacity >= $guestCount;
    }

    public function comparePrices(array $venues): array
    {
        return collect($venues)
            ->sortBy('price_min')
            ->values()
            ->map(function ($v) {
                $v['value_score'] = round(($v['rating'] ?? 0) / max(1, ($v['price_min'] ?? 1) / 1000), 2);
                return $v;
            })
            ->toArray();
    }

    /** Best-effort pick used by the manager agent when auto-planning */
    public function recommend(string $city, int $guestCount, float $budgetCeiling): array
    {
        $venues = $this->findVenues($city, $guestCount);
        if (empty($venues)) {
            return [
                'name' => 'No exact match — manual sourcing required',
                'capacity' => $guestCount,
                'price_range' => 'N/A',
            ];
        }

        $best = $this->comparePrices($venues)[0];

        return [
            'name' => $best['name'],
            'capacity' => $best['capacity'],
            'price_range' => '$'.number_format($best['price_min']).' – $'.number_format($best['price_max']),
        ];
    }
}
