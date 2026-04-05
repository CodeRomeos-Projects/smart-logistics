<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LiftingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'vessel' => $this->vessel ? [
                'uuid' => $this->vessel->uuid,
                'name' => $this->vessel->name,
            ] : null,
            'buyer_company' => [
                'uuid' => $this->buyerCompany->uuid,
                'name' => $this->buyerCompany->name,
            ],
            'quantity_lifted' => (float) $this->quantity_lifted,
            'date' => $this->date->format('Y-m-d'),
            'remarks' => $this->remarks,
        ];
    }
}
