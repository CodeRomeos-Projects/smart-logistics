<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NetworkPostInteractionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'interaction_type' => $this->interaction_type,
            'comment_text' => $this->comment_text,
            'user' => [
                'uuid' => $this->user->uuid,
                'name' => $this->user->name,
                'avatar_path' => $this->user->avatar_path,
                'headline' => $this->user->headline,
            ],
            'created_at' => $this->created_at,
        ];
    }
}
