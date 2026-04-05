<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AdjustLiftingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'vessel_uuid' => 'required|exists:vessels,uuid',
            'buyer_company_uuid' => 'required|exists:companies,uuid',
            'quantity_lifted' => 'required|numeric|min:0',
            'date' => 'required|date',
            'remarks' => 'nullable|string|max:1000',
        ];
    }
}
