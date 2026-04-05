<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PaymentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'deal_id' => $this->deal_id,
            'amount' => (float) $this->amount,
            'payment_status' => $this->payment_status,
            'due_date' => $this->due_date?->format('Y-m-d'),
            'remaining_amount' => $this->remaining_amount ? (float) $this->remaining_amount : null,
            'payment_date' => $this->payment_date?->format('Y-m-d'),
            'notes' => $this->notes,
            'is_overdue' => $this->isOverdue(),
            'buyer_company' => [
                'id' => $this->buyerCompany->id,
                'name' => $this->buyerCompany->name,
            ],
            'seller_company' => [
                'id' => $this->sellerCompany->id,
                'name' => $this->sellerCompany->name,
            ],
            'transactions' => $this->whenLoaded('transactions', function () {
                return PaymentTransactionResource::collection($this->transactions);
            }),
            'created_at' => $this->created_at,
        ];
    }
}
