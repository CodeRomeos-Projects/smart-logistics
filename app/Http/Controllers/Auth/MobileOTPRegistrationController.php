<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;

class MobileOTPRegistrationController extends Controller
{
    /**
     * Send OTP to the user's mobile number for registration.
     */
    public function sendOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'regex:/^\+[1-9]\d{1,14}$/', 'unique:users'],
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
        ]);

        $this->ensureIsNotRateLimited($request);

        $registration = $request->session()->get('registration');

        if (!$registration ||
            $registration['otp'] !== $request->otp ||
            $registration['phone'] !== $request->phone ||
            $registration['name'] !== $request->name) {
            RateLimiter::hit($this->throttleKey($request));
            throw ValidationException::withMessages([
                'otp' => __('auth.failed'),
            ]);
        }

        $user = User::create([
            'name' => $request->name,
            'phone' => $request->phone,
            'phone_verified_at' => now(),
            'password' => Hash::make(Str::random(32)), // Generate a random password
        ]);

        event(new Registered($user));

        Auth::login($user);
        $request->session()->forget('registration');
        $request->session()->regenerate();

        RateLimiter::clear($this->throttleKey($request));

        return redirect()->intended(route('dashboard', absolute: false));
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