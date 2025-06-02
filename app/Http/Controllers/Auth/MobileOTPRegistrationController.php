<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\City;
use App\Models\Company;
use App\Models\CompanyCategory;
use App\Models\Country;
use App\Models\State;
use App\Models\User;
use App\Providers\RouteServiceProvider;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class MobileOTPRegistrationController extends Controller
{
    /**
     * Display the mobile OTP registration view.
     */
    public function create(): Response
    {
        $india = Country::where('iso3', 'IND')->first();

        return Inertia::render('auth/register-mobile', [
            'companyCategories' => CompanyCategory::all(),
            'countries' => Country::all(),
            'states' => $india ? State::where('country_id', $india->id)->get() : collect(),
            'cities' => $india ? City::where('country_id', $india->id)->get() : collect(),
            'defaultCountry' => $india,
        ]);
    }

    /**
     * Send OTP for registration.
     */
    public function sendOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'phone' => ['required', 'string', 'regex:/^\+[1-9]\d{1,14}$/', 'unique:users'],
            'company_name' => 'required|string|max:255',
            'gst_number' => 'nullable|string|max:255|unique:companies',
            'address' => 'required|string|max:255',
            'city_id' => 'required|exists:cities,id',
            'state_id' => 'required|exists:states,id',
            'country_id' => 'required|exists:countries,id',
            'postal_code' => 'required|string|max:20',
            'company_phone' => 'required|string|regex:/^\+[1-9]\d{1,14}$/',
            'company_email' => 'required|email|max:255',
            'website' => 'nullable|url|max:255',
            'company_category_id' => 'required|exists:company_categories,id',
        ]);

        $this->ensureIsNotRateLimited($request);

        // TODO: Implement actual OTP sending logic
        $otp = '123456'; // For testing only

        session([
            'registration' => [
                'name' => $request->name,
                'phone' => $request->phone,
                'company_name' => $request->company_name,
                'gst_number' => $request->gst_number,
                'address' => $request->address,
                'city_id' => $request->city_id,
                'state_id' => $request->state_id,
                'country_id' => $request->country_id,
                'postal_code' => $request->postal_code,
                'company_phone' => $request->company_phone,
                'company_email' => $request->company_email,
                'website' => $request->website,
                'company_category_id' => $request->company_category_id,
                'otp' => $otp,
                'expires_at' => now()->addMinutes(10),
            ],
        ]);

        return redirect()->route('register.mobile.verify');
    }

    /**
     * Display the OTP verification view.
     */
    public function showVerificationForm(): Response
    {
        if (!session()->has('registration')) {
            return redirect()->route('register.mobile');
        }

        return Inertia::render('auth/verify-mobile-otp');
    }

    /**
     * Verify OTP and complete registration.
     */
    public function verifyOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'otp' => ['required', 'string', 'size:6'],
        ]);

        $this->ensureIsNotRateLimited($request);

        $registration = session('registration');

        if (!$registration || now()->isAfter($registration['expires_at'])) {
            session()->forget('registration');
            throw ValidationException::withMessages([
                'otp' => __('auth.otp_expired'),
            ]);
        }

        if ($registration['otp'] !== $request->otp) {
            throw ValidationException::withMessages([
                'otp' => __('auth.invalid_otp'),
            ]);
        }

        $company = Company::create([
            'name' => $registration['company_name'],
            'gst_number' => $registration['gst_number'],
            'address' => $registration['address'],
            'city_id' => $registration['city_id'],
            'state_id' => $registration['state_id'],
            'country_id' => $registration['country_id'],
            'postal_code' => $registration['postal_code'],
            'phone' => $registration['company_phone'],
            'email' => $registration['company_email'],
            'website' => $registration['website'],
            'company_category_id' => $registration['company_category_id'],
        ]);

        $user = User::create([
            'name' => $registration['name'],
            'phone' => $registration['phone'],
            'password' => Hash::make(str_random(16)), // Generate a random password
            'company_id' => $company->id,
        ]);

        session()->forget('registration');
        Auth::login($user);

        return redirect()->intended(RouteServiceProvider::HOME);
    }

    /**
     * Ensure the registration request is not rate limited.
     */
    protected function ensureIsNotRateLimited(Request $request): void
    {
        $key = $this->throttleKey($request);

        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);

            throw ValidationException::withMessages([
                'phone' => trans('auth.throttle', [
                    'seconds' => $seconds,
                    'minutes' => ceil($seconds / 60),
                ]),
            ]);
        }

        RateLimiter::hit($key, 300); // 5 minutes
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    protected function throttleKey(Request $request): string
    {
        return Str::transliterate(Str::lower($request->input('phone')).'|'.$request->ip());
    }
}