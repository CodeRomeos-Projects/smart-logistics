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
            'id' => $this->id,
            'message_type' => $this->message_type,
            'content' => $this->content,
            'media_path' => $this->media_path,
            'media_url' => $this->media_path ? \Storage::url($this->media_path) : null,
            'is_pinned' => $this->is_pinned,
            'pinned_at' => $this->pinned_at?->format('Y-m-d H:i:s'),
            'user' => [
                'id' => $this->user->id,
                'name' => $this->user->name,
            ],
            // Closure: array must not be built eagerly or PHP evaluates $this->deal->id even when the condition fails.
            'deal' => $this->when(
                $this->relationLoaded('deal') && $this->deal !== null,
                fn () => [
                    'id' => $this->deal->id,
                    'truck_number' => $this->deal->truck_number,
                ]
            ),
            'created_at' => $this->created_at,
        ];
    }
}
