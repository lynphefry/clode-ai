<?php

namespace App\Services\Agents;

use App\Models\Vendor;

/**
 * Vendor Agent
 * - Finds photographers, caterers, decorators
 * - Rates/ranks vendors by verified review scores
 */
class VendorAgent extends BaseAgent
{
    public function key(): string { return 'vendor'; }
    public function label(): string { return 'Vendor Agent'; }

    public function find(string $category, ?string $city = null): array
    {
        $query = Vendor::query()->where('category', $category);
        if ($city) $query->where('city', $city);
        return $query->orderByDesc('rating')->get()->toArray();
    }

    public function findPhotographers(?string $city = null): array { return $this->find('Photographer', $city); }
    public function findCaterers(?string $city = null): array { return $this->find('Caterer', $city); }
    public function findDecorators(?string $city = null): array { return $this->find('Decorator', $city); }

    public function rate(Vendor $vendor): float
    {
        $avg = $vendor->reviews()->avg('rating');
        return $avg ? round($avg, 1) : $vendor->rating;
    }

    /** Shortlist of one vendor per required category, used for auto-planning */
    public function shortlist(?string $city = null): array
    {
        $names = [];
        foreach (['Photographer', 'Caterer', 'Decorator'] as $cat) {
            $vendor = Vendor::query()->where('category', $cat)
                ->when($city, fn ($q) => $q->where('city', $city))
                ->orderByDesc('rating')->first();
            if ($vendor) $names[] = $vendor->name;
        }
        return $names ?: ['No vendors on file yet for this city — Vendor Agent will source externally'];
    }
}
