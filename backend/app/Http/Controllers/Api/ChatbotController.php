<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use App\Services\Agents\ChatbotAgent;
use Illuminate\Http\Request;

class ChatbotController extends Controller
{
    public function __construct(protected ChatbotAgent $chatbotAgent) {}

    public function message(Request $request)
    {
        $data = $request->validate(['message' => 'required|string|max:1000']);
        $userId = $request->user()?->id;

        ChatMessage::create(['user_id' => $userId, 'role' => 'user', 'message' => $data['message']]);

        $result = $this->chatbotAgent->route($data['message']);

        ChatMessage::create([
            'user_id' => $userId,
            'role' => 'agent',
            'agent' => $result['agent'],
            'message' => $result['reply'],
        ]);

        return response()->json($result);
    }
}
