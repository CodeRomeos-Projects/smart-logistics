<?php

namespace App\Http\Requests\Auth;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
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
			'user_type' => 'required|in:end_user,trader',
			'company_name' => 'required|string|max:255',
			'company_is_new' => 'required|boolean',
			'company_id' => 'required_if:company_is_new,false|exists:companies,id',
			'designation' => 'nullable|string|max:255',
			'verification_document' => 'nullable|file|mimes:jpeg,jpg,png,pdf|max:5120', // 5MB max
		];

		// If new company, require company details
		if ($this->input('company_is_new')) {
			$rules = array_merge($rules, [
				'company_name' => 'required|string|max:255|unique:companies,name',
			]);
		}

		return $rules;
	}

	public function messages(): array
	{
		return [
			'phone.unique' => 'This phone number is already registered.',
			'company_id.required_if' => 'Please select a company or create a new one.',
		];
	}
}
