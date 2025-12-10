<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Message;
use App\Models\User;
use App\Repositories\MessageRepository;
use Illuminate\Support\Facades\DB;

class PinMessageAction
{
    public function __construct(
        private MessageRepository $messageRepository
    ) {
    }

    public function execute(Message $message, User $user): bool
    {
        return DB::transaction(function () use ($message, $user) {
            // Verify user is participant in chat
            $isParticipant = $message->chat->participants()
                ->where('user_id', $user->id)
                ->exists();

            if (!$isParticipant) {
                throw new \Exception('You are not a participant in this chat');
            }

            // Toggle pin status
            $pinned = !$message->is_pinned;

            return $this->messageRepository->pin($message);
        });
    }
}

