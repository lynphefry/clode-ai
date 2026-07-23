<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Agents\BudgetAgent;
use Illuminate\Http\Request;

class BudgetController extends Controller
{
    public function __construct(protected BudgetAgent $budgetAgent) {}

    public function show(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);

        return response()->json([
            'items' => $event->budgetItems,
            'report' => $this->budgetAgent->report($event),
        ]);
    }

    public function updateItem(Request $request, Event $event, \App\Models\BudgetItem $item)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        $data = $request->validate(['actual_amount' => 'required|numeric|min:0']);
        $item->update($data);

        $suggestions = $this->budgetAgent->suggestAlternatives($item);

        return response()->json(['item' => $item, 'suggestions' => $suggestions]);
    }
}
