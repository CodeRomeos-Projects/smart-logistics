<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class LoginUserAction
{
    public function execute(string $identifier, string $password, bool $remember = false): ?User
    {
        // Try email or phone
        $user = User::where('email', $identifier)
            ->orWhere('phone', $identifier)
            ->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return null;
        }

        // Update login tracking
        $user->update([
            'last_login_at' => now(),
            'login_count' => $user->login_count + 1,
            'device_info' => [
                'ip' => request()->ip(),
                'user_agent' => request()->userAgent(),
            ],
        ]);

        Auth::login($user, $remember);

        return $user;
    }
}

