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
                'id' => $this->vessel->id,
                'name' => $this->vessel->name,
            ] : null,
            'buyer_company' => [
                'id' => $this->buyerCompany->id,
                'name' => $this->buyerCompany->name,
            ],
            'quantity_lifted' => (float) $this->quantity_lifted,
            'date' => $this->date->format('Y-m-d'),
            'remarks' => $this->remarks,
        ];
    }
}

