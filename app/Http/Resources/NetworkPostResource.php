<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NetworkPostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'uuid' => $this->uuid,
            'content' => $this->content,
            'image_paths' => $this->image_paths,
            'likes_count' => $this->likes_count,
            'comments_count' => $this->comments_count,
            'shares_count' => $this->shares_count ?? 0,
            'user' => [
                'uuid' => $this->user->uuid,
                'name' => $this->user->name,
                'avatar_path' => $this->user->avatar_path,
                'headline' => $this->user->headline,
            ],
            'company' => [
                'uuid' => $this->company->uuid,
                'name' => $this->company->name,
            ],
            'created_at' => $this->created_at,
            'interactions' => NetworkPostInteractionResource::collection($this->whenLoaded('interactions')),
        ];
    }
}
