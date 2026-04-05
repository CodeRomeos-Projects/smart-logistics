<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AdjustStockRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'vessel_uuid' => 'required|exists:vessels,uuid',
            'total_quantity' => 'required|numeric|min:0',
            'sold_quantity' => 'nullable|numeric|min:0',
            'transaction' => 'nullable|array',
            'transaction.transaction_type' => 'required_with:transaction|in:purchase,sale',
            'transaction.party_company_uuid' => 'required_with:transaction|exists:companies,uuid',
            'transaction.quantity' => 'required_with:transaction|numeric|min:0',
            'transaction.rate_per_mt' => 'nullable|numeric|min:0',
            'transaction.date' => 'required_with:transaction|date',
        ];
    }
}
