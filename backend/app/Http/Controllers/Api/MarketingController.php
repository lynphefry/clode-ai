<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Services\Agents\MarketingAgent;
use Illuminate\Http\Request;

class MarketingController extends Controller
{
    public function __construct(protected MarketingAgent $marketingAgent) {}

    public function generate(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        $platform = $request->input('platform', 'Instagram');

        $post = $this->marketingAgent->createPost($event, $platform);

        return response()->json([
            'post' => $post,
            'poster_brief' => $this->marketingAgent->posterBrief($event),
        ]);
    }

    public function index(Request $request, Event $event)
    {
        abort_unless($event->user_id === $request->user()->id || $request->user()->isAdmin(), 403);
        return response()->json($event->marketingPosts);
    }
}
