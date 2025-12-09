<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Facades\Cache;

class SendOTPLoginAction
{
    public function execute(string $phone): bool
    {
        $user = User::where('phone', $phone)->first();

        if (!$user) {
            return false;
        }

        // Generate 6-digit OTP
        $otp = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        // Store OTP in cache for 10 minutes
        Cache::put("otp_login_{$phone}", $otp, now()->addMinutes(10));

        // TODO: Send OTP via SMS service
        // For now, log it (remove in production)
        \Log::info("OTP for {$phone}: {$otp}");

        return true;
    }
}

