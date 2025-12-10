<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Chat;
use App\Models\User;
use App\Repositories\ChatRepository;
use Illuminate\Support\Facades\DB;

class CreateChatAction
{
    public function __construct(
        private ChatRepository $chatRepository
    ) {
    }

    public function execute(User $user, string $type, array $data): Chat
    {
        return DB::transaction(function () use ($user, $type, $data) {
            $chat = $this->chatRepository->create([
                'chat_type' => $type,
                'name' => $data['name'] ?? null,
                'created_by' => $user->id,
            ]);

            // Add participants
            $participants = $data['participants'] ?? [];

            if ($type === 'personal' && count($participants) === 1) {
                // Personal chat - add both users
                $otherUser = \App\Models\User::findOrFail($participants[0]);
                $chat->participants()->createMany([
                    [
                        'user_id' => $user->id,
                        'company_id' => $user->company_id,
                        'role' => 'member',
                    ],
                    [
                        'user_id' => $otherUser->id,
                        'company_id' => $otherUser->company_id,
                        'role' => 'member',
                    ],
                ]);
            } elseif ($type === 'group') {
                // Group chat - add all participants
                foreach ($participants as $participantId) {
                    $participant = \App\Models\User::findOrFail($participantId);
                    $chat->participants()->create([
                        'user_id' => $participant->id,
                        'company_id' => $participant->company_id,
                        'role' => $participant->id === $user->id ? 'admin' : 'member',
                    ]);
                }
            }

            return $chat->fresh(['participants.user', 'participants.company']);
        });
    }
}

