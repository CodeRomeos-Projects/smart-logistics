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
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class MobileOTPRegistrationController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register', [
            'companyCategories' => CompanyCategory::all(),
        ]);
    }

    /**
     * Send OTP to the user's mobile number for registration.
     */
    public function sendOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'regex:/^\+[1-9]\d{1,14}$/', 'unique:users'],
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

        $this->ensureIsNotRateLimited($request);

        // TODO: Integrate with your SMS service provider here
        // For now, we'll use a static OTP for testing
        $otp = '123456';
        session([
            'registration' => [
                'name' => $request->name,
                'phone' => $request->phone,
                'otp' => $otp,
                'company_name' => $request->company_name,
                'gst_number' => $request->gst_number,
                'address' => $request->address,
                'city' => $request->city,
                'state' => $request->state,
                'country' => $request->country,
                'postal_code' => $request->postal_code,
                'company_phone' => $request->company_phone,
                'company_email' => $request->company_email,
                'website' => $request->website,
                'company_category_id' => $request->company_category_id,
            ],
        ]);

        RateLimiter::clear($this->throttleKey($request));

        return back()->with('status', 'otp-sent');
    }

    /**
     * Verify OTP and register the user.
     */
    public function verifyOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'regex:/^\+[1-9]\d{1,14}$/', 'unique:users'],
            'otp' => ['required', 'string', 'size:6'],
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

        $this->ensureIsNotRateLimited($request);

        $registration = $request->session()->get('registration');

        if (!$registration ||
            $registration['otp'] !== $request->otp ||
            $registration['phone'] !== $request->phone ||
            $registration['name'] !== $request->name ||
            $registration['company_name'] !== $request->company_name ||
            $registration['gst_number'] !== $request->gst_number ||
            $registration['address'] !== $request->address ||
            $registration['city'] !== $request->city ||
            $registration['state'] !== $request->state ||
            $registration['country'] !== $request->country ||
            $registration['postal_code'] !== $request->postal_code ||
            $registration['company_phone'] !== $request->company_phone ||
            $registration['company_email'] !== $request->company_email ||
            $registration['company_category_id'] !== $request->company_category_id) {
            RateLimiter::hit($this->throttleKey($request));
            throw ValidationException::withMessages([
                'otp' => __('auth.failed'),
            ]);
        }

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
            'phone' => $request->phone,
            'phone_verified_at' => now(),
            'password' => Hash::make(Str::random(32)), // Generate a random password
            'company_id' => $company->id,
        ]);

        event(new Registered($user));

        Auth::login($user);
        $request->session()->forget('registration');
        $request->session()->regenerate();

        RateLimiter::clear($this->throttleKey($request));

        return redirect(RouteServiceProvider::HOME);
    }

    /**
     * Ensure the registration request is not rate limited.
     */
    protected function ensureIsNotRateLimited(Request $request): void
    {
        if (!RateLimiter::tooManyAttempts($this->throttleKey($request), 5)) {
            return;
        }

        $seconds = RateLimiter::availableIn($this->throttleKey($request));

        throw ValidationException::withMessages([
            'phone' => __('auth.throttle', [
                'seconds' => $seconds,
                'minutes' => ceil($seconds / 60),
            ]),
        ]);
    }

    /**
     * Get the rate limiting throttle key for the request.
     */
    protected function throttleKey(Request $request): string
    {
        return Str::transliterate(Str::lower($request->phone).'|'.$request->ip());
    }
}