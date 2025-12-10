<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StockResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'vessel' => [
                'id' => $this->vessel->id,
                'name' => $this->vessel->name,
                'arrival_date' => $this->vessel->arrival_date?->format('Y-m-d'),
            ],
            'total_quantity' => (float) $this->total_quantity,
            'sold_quantity' => (float) $this->sold_quantity,
            'remaining_quantity' => (float) $this->remaining_quantity,
            'sold_percentage' => $this->total_quantity > 0
                ? round(($this->sold_quantity / $this->total_quantity) * 100, 2)
                : 0,
            'remaining_percentage' => $this->total_quantity > 0
                ? round(($this->remaining_quantity / $this->total_quantity) * 100, 2)
                : 0,
        ];
    }
}
