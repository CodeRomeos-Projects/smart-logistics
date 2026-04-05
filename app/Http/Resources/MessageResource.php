<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MessageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'uuid' => $this->uuid,
            'message_type' => $this->message_type,
            'content' => $this->content,
            'media_path' => $this->media_path,
            'media_url' => $this->media_path ? \Storage::url($this->media_path) : null,
            'is_pinned' => $this->is_pinned,
            'pinned_at' => $this->pinned_at?->format('Y-m-d H:i:s'),
            'user' => [
                'uuid' => $this->user->uuid,
                'name' => $this->user->name,
            ],
            // Closure: do not evaluate $this->deal when missing.
            'deal' => $this->when(
                $this->relationLoaded('deal') && $this->deal !== null,
                fn () => [
                    'uuid' => $this->deal->uuid,
                    'truck_number' => $this->deal->truck_number,
                ]
            ),
            'created_at' => $this->created_at,
        ];
    }
}
