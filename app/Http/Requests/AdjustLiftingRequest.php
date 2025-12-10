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
            'vessel_id' => 'required|exists:vessels,id',
            'buyer_company_id' => 'required|exists:companies,id',
            'quantity_lifted' => 'required|numeric|min:0',
            'date' => 'required|date',
            'remarks' => 'nullable|string|max:1000',
        ];
    }
}
