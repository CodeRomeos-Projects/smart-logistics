<?php

namespace App\Http\Requests\Auth;

use App\Enums\UserType;
use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;

class RegisterRequest extends FormRequest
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
		$rules = [
			'name' => 'required|string|max:255',
			'phone' => 'required|string|unique:users,phone',
			'email' => 'nullable|string|email|max:255|unique:' . User::class,
			'password' => ['nullable', 'confirmed', Rules\Password::defaults()],
			'user_type' => ['required', Rule::enum(UserType::class)],
			'company_name' => 'required|string|max:255',
			'company_is_new' => 'required|boolean',
			'company_uuid' => 'required_if:company_is_new,false|nullable|exists:companies,uuid',
			'designation' => 'required_if:company_is_new,false|nullable|string|max:255',
			'verification_document' => 'nullable|file|mimes:jpeg,jpg,png,pdf|max:5120', // 5MB max
		];

		// If new company, require company details and verification document
		if ($this->input('company_is_new')) {
			$rules = array_merge($rules, [
				'company_name' => 'required|string|max:255|unique:companies,name',
				'address' => 'required|string|max:500',
				'postal_code' => 'required|string|max:20',
				'company_phone' => 'required|string|max:20',
				'company_email' => 'required|email|max:255',
				'company_category_id' => 'required|exists:company_categories,id',
				'country_id' => 'required|exists:countries,id',
				'state_id' => 'required|exists:states,id',
				'city_id' => 'required|exists:cities,id',
				'verification_document' => 'required|file|mimes:jpeg,jpg,png,pdf|max:5120',
			]);
		}

		return $rules;
	}

	public function messages(): array
	{
		return [
			'phone.unique' => 'This phone number is already registered.',
			'company_uuid.required_if' => 'Please select a company or create a new one.',
		];
	}
}
