<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\City;
use App\Models\Company;
use App\Models\CompanyCategory;
use App\Models\Country;
use App\Models\State;
use App\Models\User;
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
		$india = Country::where('iso3', 'IND')->first();

		return Inertia::render('auth/register', [
			'companyCategories' => CompanyCategory::all(),
			'countries' => Country::all(),
			'states' => $india ? State::where('country_id', $india->id)->get() : collect(),
			'cities' => $india ? City::where('country_id', $india->id)->get() : collect(),
			'defaultCountry' => $india,
		]);
	}

	/**
	 * Handle an incoming registration request.
	 *
	 * @throws \Illuminate\Validation\ValidationException
	 */
	public function store(RegisterRequest $request): RedirectResponse
	{

		$company = Company::create([
			'name' => $request->company_name,
			'gst_number' => $request->gst_number,
			'address' => $request->address,
			'city_id' => $request->city_id,
			'state_id' => $request->state_id,
			'country_id' => $request->country_id,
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

		return redirect()->intended(route('dashboard', absolute: false));
	}
}
