<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\CompanyCategory;
use App\Models\User;
use App\Providers\RouteServiceProvider;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
	/**
	 * Display the registration view.
	 */
	public function create(): Response
	{
		return Inertia::render('auth/register', [
			'companyCategories' => CompanyCategory::all(),
		]);
	}

	/**
	 * Handle an incoming registration request.
	 *
	 * @throws \Illuminate\Validation\ValidationException
	 */
	public function store(Request $request): RedirectResponse
	{
		$request->validate([
			'name' => 'required|string|max:255',
			'email' => 'required|string|email|max:255|unique:'.User::class,
			'password' => ['required', 'confirmed', Rules\Password::defaults()],
			'company_name' => 'required|string|max:255',
			'gst_number' => 'nullable|string|max:255|unique:companies',
			'address' => 'required|string|max:255',
			'city' => 'required|string|max:255',
			'state' => 'required|string|max:255',
			'country' => 'required|string|max:255',
			'postal_code' => 'required|string|max:20',
			'company_phone' => 'required|string|regex:/^\+[1-9]\d{1,14}$/',
			'company_email' => 'required|email|max:255',
			'website' => 'nullable|url|max:255',
			'company_category_id' => 'required|exists:company_categories,id',
		]);

		$company = Company::create([
			'name' => $request->company_name,
			'gst_number' => $request->gst_number,
			'address' => $request->address,
			'city' => $request->city,
			'state' => $request->state,
			'country' => $request->country,
			'postal_code' => $request->postal_code,
			'phone' => $request->company_phone,
			'email' => $request->company_email,
			'website' => $request->website,
			'company_category_id' => $request->company_category_id,
		]);

		$user = User::create([
			'name' => $request->name,
			'email' => $request->email,
			'password' => Hash::make($request->password),
			'company_id' => $company->id,
		]);

		event(new Registered($user));

		Auth::login($user);

		return redirect(RouteServiceProvider::HOME);
	}
}
