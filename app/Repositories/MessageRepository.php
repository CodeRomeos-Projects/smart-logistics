<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Chat;
use App\Models\Message;
use Illuminate\Database\Eloquent\Collection;

class MessageRepository
{
    public function create(array $data): Message
    {
        return Message::create($data);
    }

    public function getByChat(Chat $chat, int $limit = 50): Collection
    {
        return Message::where('chat_id', $chat->id)
            ->latest()
            ->limit($limit)
            ->with(['user', 'deal'])
            ->get()
            ->reverse();
    }

    public function pin(Message $message): bool
    {
        return $message->update([
            'is_pinned' => !$message->is_pinned,
            'pinned_at' => $message->is_pinned ? null : now(),
        ]);
    }

    public function setReminder(Message $message, int $userId, \Carbon\Carbon $reminderTime): \App\Models\MessageReminder
    {
        return $message->reminders()->create([
            'user_id' => $userId,
            'reminder_time' => $reminderTime,
        ]);
    }

    public function search(Chat $chat, string $query): Collection
    {
        return Message::where('chat_id', $chat->id)
            ->where('content', 'like', "%{$query}%")
            ->with(['user', 'deal'])
            ->get();
    }
}

