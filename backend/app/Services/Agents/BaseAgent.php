<?php

namespace App\Services\Agents;

/**
 * Base contract every specialist agent implements. Keeping a common
 * shape lets the EventManagerAgent dispatch to any agent generically
 * and log a consistent trace of what each agent did and why.
 */
abstract class BaseAgent
{
    /** Machine name used in dispatch logs, e.g. "venue" */
    abstract public function key(): string;

    /** Human label used in UI / chatbot responses, e.g. "Venue Agent" */
    abstract public function label(): string;

    protected function trace(string $action, array $context = []): array
    {
        return [
            'agent' => $this->label(),
            'action' => $action,
            'context' => $context,
            'at' => now()->toIso8601String(),
        ];
    }
}
