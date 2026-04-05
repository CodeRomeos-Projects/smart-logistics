<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Chat;
use App\Models\Company;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class ChatRepository
{
    public function create(array $data): Chat
    {
        return Chat::create($data);
    }

    public function getUserChats(User $user, string $type = 'personal'): Collection
    {
        return Chat::whereHas('participants', function ($q) use ($user) {
            $q->where('user_id', $user->id);
        })
        ->where('chat_type', $type)
        ->with([
            'participants.user',
            'participants.company',
            'messages' => function ($q) {
                $q->latest()->limit(1);
            },
            'messages.user',
        ])
        ->latest()
        ->get();
    }

    public function getOrCreatePersonalChat(User $user1, User $user2): Chat
    {
        $chat = Chat::where('chat_type', 'personal')
            ->whereHas('participants', function ($q) use ($user1) {
                $q->where('user_id', $user1->id);
            })
            ->whereHas('participants', function ($q) use ($user2) {
                $q->where('user_id', $user2->id);
            })
            ->first();

        if (!$chat) {
            $chat = $this->create([
                'chat_type' => 'personal',
                'created_by' => $user1->id,
            ]);

            $chat->participants()->createMany([
                ['user_id' => $user1->id, 'company_id' => $user1->company_id],
                ['user_id' => $user2->id, 'company_id' => $user2->company_id],
            ]);
        }

        return $chat;
    }
}

