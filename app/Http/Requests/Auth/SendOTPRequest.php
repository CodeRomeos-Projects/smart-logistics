<?php

namespace App\Http\Requests\Auth;

use App\Enums\UserType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SendOTPRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'phone' => [
                'required', 
                'string', 
                // 'regex:/^\+[1-9]\d{1,14}$/', 
                'unique:users'
            ],
            'company_name' => 'required|string|max:255',
            'gst_number' => 'nullable|string|max:255|unique:companies',
            'address' => 'required|string|max:255',
            'city_id' => 'required|exists:cities,id',
            'state_id' => 'required|exists:states,id',
            'country_id' => 'required|exists:countries,id',
            'postal_code' => 'required|string|max:20',
            'company_phone' => 'required|string',
            'company_email' => 'required|email|max:255',
            'website' => 'nullable|url|max:255',
            'company_category_id' => 'required|exists:company_categories,id',
            'user_type' => ['required', Rule::enum(UserType::class)],
        ];
    }
}