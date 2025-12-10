<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\ReminderTriggered;
use App\Models\Message;
use App\Models\User;
use App\Repositories\MessageRepository;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class SetMessageReminderAction
{
    public function __construct(
        private MessageRepository $messageRepository
    ) {
    }

    public function execute(Message $message, User $user, Carbon $reminderTime): \App\Models\MessageReminder
    {
        return DB::transaction(function () use ($message, $user, $reminderTime) {
            // Verify user is participant
            $isParticipant = $message->chat->participants()
                ->where('user_id', $user->id)
                ->exists();

            if (!$isParticipant) {
                throw new \Exception('You are not a participant in this chat');
            }

            // Create reminder
            $reminder = $this->messageRepository->setReminder($message, $user->id, $reminderTime);

            return $reminder;
        });
    }
}

