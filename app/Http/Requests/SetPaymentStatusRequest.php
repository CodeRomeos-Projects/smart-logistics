<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SetPaymentStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'payment_status' => 'required|in:pending,cleared,credit,partial',
            'amount' => 'required|numeric|min:0',
            'due_date' => 'required_if:payment_status,credit|required_if:payment_status,partial|date|after:today',
            'remaining_amount' => 'required_if:payment_status,partial|numeric|min:0',
            'notes' => 'nullable|string|max:1000',
        ];
    }

    public function messages(): array
    {
        return [
            'due_date.required_if' => 'Due date is required for credit or partial payments.',
            'remaining_amount.required_if' => 'Remaining amount is required for partial payments.',
        ];
    }
}
