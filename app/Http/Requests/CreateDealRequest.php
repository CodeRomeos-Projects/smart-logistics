<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CreateDealRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $user = $this->user();

        $rules = [
            'truck_number' => 'required|string|max:50',
            'vessel_name' => 'required|string|max:255',
            'seller_id' => 'required|exists:users,id',
            'seller_company_id' => 'required|exists:companies,id',
            'remarks' => 'nullable|string|max:1000',
        ];

        // For traders, buyer is optional (can select)
        // For end users, buyer is auto-filled
        if ($user && $user->isTrader()) {
            $rules['buyer_id'] = 'nullable|exists:users,id';
            $rules['buyer_company_id'] = 'nullable|exists:companies,id';
        }

        return $rules;
    }
}
