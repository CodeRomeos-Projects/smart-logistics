<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\MessageSent;
use App\Models\Chat;
use App\Models\Message;
use App\Models\User;
use App\Repositories\MessageRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class SendMessageAction
{
    public function __construct(
        private MessageRepository $messageRepository
    ) {
    }

    public function execute(Chat $chat, User $user, array $data): Message
    {
        return DB::transaction(function () use ($chat, $user, $data) {
            // Verify user is participant
            $isParticipant = $chat->participants()
                ->where('user_id', $user->id)
                ->exists();

            if (!$isParticipant) {
                throw new \Exception('You are not a participant in this chat');
            }

            $messageType = $data['message_type'] ?? 'text';
            $mediaPath = null;

            // Handle media upload
            if (isset($data['media']) && $data['media'] instanceof UploadedFile) {
                $mediaPath = $data['media']->store("chat/{$chat->id}", 'public');
                $messageType = $data['media']->getMimeType() === 'application/pdf' ? 'document' : 'image';
            }

            $message = $this->messageRepository->create([
                'chat_id' => $chat->id,
                'user_id' => $user->id,
                'message_type' => $messageType,
                'content' => $data['content'] ?? null,
                'media_path' => $mediaPath,
                'deal_reference_id' => $data['deal_reference_id'] ?? null,
            ]);

            // Update last read for sender
            $chat->participants()
                ->where('user_id', $user->id)
                ->update(['last_read_at' => now()]);

            event(new MessageSent($message, $chat, $user));

            return $message->fresh(['user', 'deal']);
        });
    }
}

