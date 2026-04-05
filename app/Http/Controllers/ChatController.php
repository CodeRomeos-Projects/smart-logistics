<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateChatAction;
use App\Actions\PinMessageAction;
use App\Actions\SendMessageAction;
use App\Actions\SetMessageReminderAction;
use App\Http\Resources\ChatResource;
use App\Http\Resources\MessageResource;
use App\Models\Chat;
use App\Models\Message;
use App\Repositories\ChatRepository;
use App\Repositories\MessageRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ChatController extends Controller
{
    public function __construct(
        private CreateChatAction $createChatAction,
        private SendMessageAction $sendMessageAction,
        private PinMessageAction $pinMessageAction,
        private SetMessageReminderAction $setReminderAction,
        private ChatRepository $chatRepository,
        private MessageRepository $messageRepository
    ) {
    }

    public function index(Request $request): Response
    {
        $type = $request->input('type', 'personal'); // personal, group, broadcast

        $chats = $this->chatRepository->getUserChats(Auth::user(), $type);

        return Inertia::render('Chat/Index', [
            'chats' => ChatResource::collection($chats),
            'activeTab' => $type,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'chat_type' => 'required|in:group,personal,broadcast',
            'name' => 'required_if:chat_type,group|string|max:255|nullable',
            'participants' => [
                'required',
                'array',
                Rule::when(
                    $request->input('chat_type') === 'personal',
                    ['size:1'],
                    ['min:1']
                ),
            ],
            'participants.*' => 'exists:users,uuid',
        ]);

        $chat = $this->createChatAction->execute(
            Auth::user(),
            $request->input('chat_type'),
            $request->only(['name', 'participants'])
        );

        return response()->json([
            'chat' => new ChatResource($chat),
        ], 201);
    }

    public function show(Chat $chat): Response
    {
        $chat->load(['participants.user', 'participants.company']);

        // Verify user is participant
        $isParticipant = $chat->participants()
            ->where('user_id', Auth::id())
            ->exists();

        if (! $isParticipant) {
            abort(403, 'You are not a participant in this chat');
        }

        $messages = $this->messageRepository->getByChat($chat, 50);
        $pinnedMessages = Message::where('chat_id', $chat->id)
            ->where('is_pinned', true)
            ->with(['user', 'deal'])
            ->latest('pinned_at')
            ->get();

        return Inertia::render('Chat/Room', [
            'chat' => new ChatResource($chat),
            'messages' => MessageResource::collection($messages),
            'pinnedMessages' => MessageResource::collection($pinnedMessages),
        ]);
    }

    public function sendMessage(Request $request, Chat $chat): JsonResponse
    {
        $request->validate([
            'content' => 'nullable|string|max:5000',
            'media' => 'nullable|file|mimes:jpeg,jpg,png,pdf|max:10240',
            'deal_reference_uuid' => 'nullable|exists:deals,uuid',
        ]);

        $data = $request->all();
        if (! empty($data['deal_reference_uuid'])) {
            $deal = \App\Models\Deal::where('uuid', $data['deal_reference_uuid'])->first();
            $data['deal_reference_id'] = $deal?->id;
            unset($data['deal_reference_uuid']);
        }

        $message = $this->sendMessageAction->execute($chat, Auth::user(), $data);

        return response()->json([
            'message' => new MessageResource($message),
        ], 201);
    }

    public function pinMessage(Message $message): JsonResponse
    {
        $this->pinMessageAction->execute($message, Auth::user());

        return response()->json(['success' => true]);
    }

    public function setReminder(Request $request, Message $message): JsonResponse
    {
        $request->validate([
            'reminder_time' => 'required|date|after:now',
        ]);

        $reminder = $this->setReminderAction->execute(
            $message,
            Auth::user(),
            \Carbon\Carbon::parse($request->input('reminder_time'))
        );

        return response()->json([
            'reminder' => $reminder,
        ], 201);
    }

    public function search(Request $request, Chat $chat): JsonResponse
    {
        $request->validate(['q' => 'required|string|min:2']);

        $messages = $this->messageRepository->search($chat, $request->input('q'));

        return response()->json([
            'messages' => MessageResource::collection($messages),
        ]);
    }

    /**
     * JSON list of chats for the floating widget (same data as Chat index).
     */
    public function widgetData(Request $request): JsonResponse
    {
        $request->validate([
            'type' => 'sometimes|in:personal,group,broadcast',
        ]);
        $type = $request->input('type', 'personal');
        $chats = $this->chatRepository->getUserChats(Auth::user(), $type);

        return response()->json([
            'chats' => ChatResource::collection($chats),
            'activeTab' => $type,
        ]);
    }

    /**
     * Messages for a chat as JSON (widget + polling without full Inertia reload).
     */
    public function messagesJson(Chat $chat): JsonResponse
    {
        $chat->load(['participants.user', 'participants.company']);

        $isParticipant = $chat->participants()
            ->where('user_id', Auth::id())
            ->exists();

        if (! $isParticipant) {
            abort(403, 'You are not a participant in this chat');
        }

        $messages = $this->messageRepository->getByChat($chat, 100);
        $pinnedMessages = Message::query()
            ->where('chat_id', $chat->id)
            ->where('is_pinned', true)
            ->with(['user', 'deal'])
            ->latest('pinned_at')
            ->get();

        return response()->json([
            'chat' => new ChatResource($chat),
            'messages' => MessageResource::collection($messages),
            'pinnedMessages' => MessageResource::collection($pinnedMessages),
        ]);
    }
}
