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
            'uuid' => $this->uuid,
            'truck_number' => $this->truck_number,
            'vessel' => [
                'uuid' => $this->vessel->uuid,
                'name' => $this->vessel->name,
            ],
            'buyer' => $this->buyer ? [
                'uuid' => $this->buyer->uuid,
                'name' => $this->buyer->name,
            ] : null,
            'seller' => $this->seller ? [
                'uuid' => $this->seller->uuid,
                'name' => $this->seller->name,
            ] : null,
            'buyer_company' => $this->buyerCompany ? [
                'uuid' => $this->buyerCompany->uuid,
                'name' => $this->buyerCompany->name,
            ] : null,
            'seller_company' => $this->sellerCompany ? [
                'uuid' => $this->sellerCompany->uuid,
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
            'permissions' => [
                'can_set_payment_status' => $request->user()?->company_id === $this->seller_company_id,
                'can_set_confirmation_status' => $request->user()?->isTrader() && $request->user()?->company_id === $this->creator_company_id,
            ],
        ];
    }
}
