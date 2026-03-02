<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class MobileOTPController extends Controller
{
    /**
     * Send OTP to the user's mobile number.
     */
    public function sendOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'phone' => [
                'required', 
                'string', 
                // 'regex:/^\+[1-9]\d{1,14}$/'
            ],
        ]);

        $this->ensureIsNotRateLimited($request);

        $user = User::where('phone', $request->phone)->first();

        if (!$user) {
            RateLimiter::hit($this->throttleKey($request));
            throw ValidationException::withMessages([
                'phone' => __('auth.failed'),
            ]);
        }

        // TODO: Integrate with your SMS service provider here
        // For now, we'll use a static OTP for testing
        $otp = '123456';
        session(['otp' => $otp, 'phone' => $request->phone]);

        RateLimiter::clear($this->throttleKey($request));

        return back()->with('status', 'otp-sent');
    }

    /**
     * Verify OTP and authenticate the user.
     */
    public function verifyOTP(Request $request): RedirectResponse
    {
        $request->validate([
            'phone' => [
                'required', 
                'string', 
                // 'regex:/^\+[1-9]\d{1,14}$/'
            ],
            'otp' => ['required', 'string', 'size:6'],
        ]);

        $this->ensureIsNotRateLimited($request);

        if ($request->session()->get('otp') !== $request->otp ||
            $request->session()->get('phone') !== $request->phone) {
            RateLimiter::hit($this->throttleKey($request));
            throw ValidationException::withMessages([
                'otp' => __('auth.failed'),
            ]);
        }

        $user = User::where('phone', $request->phone)->first();

        if (!$user) {
            RateLimiter::hit($this->throttleKey($request));
            throw ValidationException::withMessages([
                'phone' => __('auth.failed'),
            ]);
        }

        Auth::login($user);
        $request->session()->forget(['otp', 'phone']);
        $request->session()->regenerate();

        RateLimiter::clear($this->throttleKey($request));

        return redirect()->intended(route('dashboard.index', absolute: false));
    }

    /**
     * Ensure the login request is not rate limited.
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