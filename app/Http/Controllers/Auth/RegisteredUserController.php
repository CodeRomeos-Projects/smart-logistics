<?php

namespace App\Http\Controllers\Auth;

use App\Actions\RegisterUserAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\City;
use App\Models\CompanyCategory;
use App\Models\Country;
use App\Models\State;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
	public function __construct(
		private RegisterUserAction $registerUserAction
	) {}

	/**
	 * Display the registration view.
	 */
	public function create(): Response
	{
		$india = Country::where('iso3', 'IND')->first();

		return Inertia::render('auth/register', [
			'companyCategories' => CompanyCategory::all(),
			'countries' => Country::where('iso3', 'IND')->get(),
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
		dump($request->validated());
		dd($request->all());
		$user = $this->registerUserAction->execute($request->validated());

		Auth::login($user);

		return redirect()->intended(route('dashboard', absolute: false));
	}
}
