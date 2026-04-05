<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Actions\RegisterUserAction;
use App\Enums\UserType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\SendOTPRequest;
use App\Http\Requests\Auth\VerifyOTPRequest;
use App\Models\City;
use App\Models\Company;
use App\Models\CompanyCategory;
use App\Models\Country;
use App\Models\State;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class MobileOTPRegistrationController extends Controller
{
    public function __construct(
        private RegisterUserAction $registerUserAction
    ) {}

    /**
     * Display the mobile OTP registration view.
     */
    public function create(): Response
    {
        $india = Country::where('iso3', 'IND')->first();

        return Inertia::render('auth/register-mobile', [
            'companyCategories' => CompanyCategory::all(),
            'countries' => Country::where('iso3', 'IND')->get(),
            'states' => $india ? State::where('country_id', $india->id)->get() : collect(),
            'cities' => $india ? City::where('country_id', $india->id)->get() : collect(),
            'defaultCountry' => $india,
        ]);
    }

    /**
     * Send OTP for registration.
     */
    public function sendOTP(SendOTPRequest $request): RedirectResponse
    {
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
                'user_type' => $request->enum('user_type', UserType::class)->value,
                'otp' => $otp,
                'expires_at' => now()->addMinutes(10),
            ],
        ]);

        return redirect()->route('register.mobile.verify');
    }

    /**
     * Display the OTP verification view.
     */
    public function showVerificationForm(): Response|RedirectResponse
    {
        if (! session()->has('registration')) {
            return redirect()->route('register.mobile');
        }

        return Inertia::render('auth/verify-mobile-otp');
    }

    /**
     * Verify OTP and complete registration.
     */
    public function verifyOTP(VerifyOTPRequest $request): RedirectResponse
    {
        $this->ensureIsNotRateLimited($request);

        $registration = session('registration');

        if (! $registration || now()->isAfter($registration['expires_at'])) {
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

        if (! empty($registration['gst_number'])) {
            if (Company::where('gst_number', $registration['gst_number'])->exists()) {
                throw ValidationException::withMessages([
                    'otp' => 'A company with this GST number is already registered. Please login or join the existing company.',
                ]);
            }
        }

        $user = $this->registerUserAction->execute([
            'company_is_new' => true,
            'company_name' => $registration['company_name'],
            'name' => $registration['name'],
            'phone' => $registration['phone'],
            'email' => $registration['company_email'],
            'password' => Str::random(32),
            'user_type' => $registration['user_type'] ?? null,
            'gst_number' => $registration['gst_number'] ?? null,
            'address' => $registration['address'],
            'city_id' => $registration['city_id'],
            'state_id' => $registration['state_id'],
            'country_id' => $registration['country_id'],
            'postal_code' => $registration['postal_code'],
            'company_phone' => $registration['company_phone'],
            'company_email' => $registration['company_email'],
            'website' => $registration['website'] ?? null,
            'company_category_id' => $registration['company_category_id'],
            'designation' => null,
        ]);

        session()->forget('registration');
        Auth::login($user);

        return redirect()->intended(route('dashboard.index', absolute: false));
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
