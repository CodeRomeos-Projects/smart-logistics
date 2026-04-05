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

            $participants = $data['participants'] ?? [];

            $resolve = static function (mixed $key): User {
                if (is_numeric($key)) {
                    return User::query()->whereKey((int) $key)->firstOrFail();
                }

                return User::query()->where('uuid', (string) $key)->firstOrFail();
            };

            if ($type === 'personal' && count($participants) === 1) {
                $otherUser = $resolve($participants[0]);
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
                $seen = [];
                $chat->participants()->create([
                    'user_id' => $user->id,
                    'company_id' => $user->company_id,
                    'role' => 'admin',
                ]);
                $seen[$user->id] = true;

                foreach ($participants as $participantKey) {
                    $participant = $resolve($participantKey);
                    if (isset($seen[$participant->id])) {
                        continue;
                    }
                    $chat->participants()->create([
                        'user_id' => $participant->id,
                        'company_id' => $participant->company_id,
                        'role' => 'member',
                    ]);
                    $seen[$participant->id] = true;
                }
            } elseif ($type === 'broadcast') {
                $chat->participants()->create([
                    'user_id' => $user->id,
                    'company_id' => $user->company_id,
                    'role' => 'admin',
                ]);

                foreach ($participants as $participantKey) {
                    $participant = $resolve($participantKey);
                    if ($participant->id === $user->id) {
                        continue;
                    }
                    $chat->participants()->create([
                        'user_id' => $participant->id,
                        'company_id' => $participant->company_id,
                        'role' => 'member',
                    ]);
                }
            }

            return $chat->fresh(['participants.user', 'participants.company']);
        });
    }
}
