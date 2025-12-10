<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ChatResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'chat_type' => $this->chat_type,
            'name' => $this->name,
            'participants' => $this->whenLoaded('participants', function () {
                return $this->participants->map(function ($participant) {
                    return [
                        'user' => [
                            'id' => $participant->user->id,
                            'name' => $participant->user->name,
                        ],
                        'company' => [
                            'id' => $participant->company->id,
                            'name' => $participant->company->name,
                        ],
                        'role' => $participant->role,
                        'last_read_at' => $participant->last_read_at,
                    ];
                });
            }),
            'last_message' => $this->whenLoaded('messages', function () {
                $lastMessage = $this->messages->last();
                return $lastMessage ? [
                    'content' => $lastMessage->content,
                    'created_at' => $lastMessage->created_at,
                    'user' => [
                        'id' => $lastMessage->user->id,
                        'name' => $lastMessage->user->name,
                    ],
                ] : null;
            }),
            'created_at' => $this->created_at,
        ];
    }
}
