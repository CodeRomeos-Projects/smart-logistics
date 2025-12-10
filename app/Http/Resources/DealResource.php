<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DealResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'truck_number' => $this->truck_number,
            'vessel' => [
                'id' => $this->vessel->id,
                'name' => $this->vessel->name,
            ],
            'buyer' => $this->buyer ? [
                'id' => $this->buyer->id,
                'name' => $this->buyer->name,
            ] : null,
            'seller' => $this->seller ? [
                'id' => $this->seller->id,
                'name' => $this->seller->name,
            ] : null,
            'buyer_company' => $this->buyerCompany ? [
                'id' => $this->buyerCompany->id,
                'name' => $this->buyerCompany->name,
            ] : null,
            'seller_company' => $this->sellerCompany ? [
                'id' => $this->sellerCompany->id,
                'name' => $this->sellerCompany->name,
            ] : null,
            'sharing_status' => $this->sharing_status,
            'confirmation_status' => $this->confirmation_status,
            'lr_number' => $this->lr_number,
            'remarks' => $this->remarks,
            'loading_number' => $this->loading_number,
            'created_at' => $this->created_at,
            'documents' => DocumentResource::collection($this->whenLoaded('documents')),
            'payments' => PaymentResource::collection($this->whenLoaded('payments')),
            'rates' => $this->whenLoaded('rates'),
        ];
    }
}
