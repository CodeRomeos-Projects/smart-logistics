<?php

namespace App\Http\Controllers\Auth;

use App\Actions\RegisterUserAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
	public function __construct(
		private RegisterUserAction $registerUserAction
	) {
	}

	/**
	 * Display the registration view.
	 */
	public function create(): Response
	{
		return Inertia::render('Auth/Register');
	}

	/**
	 * Handle an incoming registration request.
	 *
	 * @throws \Illuminate\Validation\ValidationException
	 */
	public function store(RegisterRequest $request): RedirectResponse
	{
		$user = $this->registerUserAction->execute($request->validated());

		Auth::login($user);

		return redirect()->intended(route('dashboard', absolute: false));
	}
}
