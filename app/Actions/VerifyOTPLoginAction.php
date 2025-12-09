<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class VerifyOTPLoginAction
{
    public function execute(string $phone, string $otp): ?User
    {
        $cachedOtp = Cache::get("otp_login_{$phone}");

        if (!$cachedOtp || $cachedOtp !== $otp) {
            return null;
        }

        $user = User::where('phone', $phone)->first();

        if (!$user) {
            return null;
        }

        // Clear OTP
        Cache::forget("otp_login_{$phone}");

        // Update login tracking
        $user->update([
            'last_login_at' => now(),
            'login_count' => $user->login_count + 1,
            'device_info' => [
                'ip' => request()->ip(),
                'user_agent' => request()->userAgent(),
            ],
        ]);

        Auth::login($user);

        return $user;
    }
}

