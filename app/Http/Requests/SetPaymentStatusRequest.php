<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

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
            'due_date' => [
                'nullable',
                'date',
                'after_or_equal:today',
                Rule::requiredIf(fn () => in_array($this->input('payment_status'), ['credit', 'partial'], true)),
            ],
            'remaining_amount' => [
                'nullable',
                'numeric',
                'min:0',
                Rule::requiredIf(fn () => $this->input('payment_status') === 'partial'),
            ],
            'notes' => 'nullable|string|max:1000',
        ];
    }

    public function messages(): array
    {
        return [
            'due_date.required' => 'Due date is required for credit or partial payments.',
            'remaining_amount.required' => 'Remaining amount is required for partial payments.',
        ];
    }
}
