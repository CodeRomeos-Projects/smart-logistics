<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VesselResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'uuid' => $this->uuid,
            'name' => $this->name,
            'arrival_date' => $this->arrival_date ? $this->arrival_date->format('Y-m-d') : null,
            'port' => $this->port,
            'unloading_location' => $this->unloading_location,
            'total_capacity' => $this->total_capacity,
            'status' => $this->status,
            'created_at' => $this->created_at->toDateTimeString(),
            'creator' => new UserResource($this->whenLoaded('createdBy')),
        ];
    }
}
