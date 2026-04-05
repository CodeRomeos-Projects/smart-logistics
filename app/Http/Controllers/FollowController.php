<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\RedirectResponse;

class FollowController extends Controller
{
    public function toggle(int $id): RedirectResponse
    {
        $userToFollow = User::findOrFail($id);
        $currentUser = Auth::user();

        if ($currentUser->id === $userToFollow->id) {
            return redirect()->back()->with('error', 'You cannot follow yourself.');
        }

        if ($currentUser->isFollowing($userToFollow)) {
            $currentUser->following()->detach($userToFollow->id);
            return redirect()->back()->with('success', 'Unfollowed successfully.');
        } else {
            $currentUser->following()->attach($userToFollow->id);
            return redirect()->back()->with('success', 'Followed successfully.');
        }
    }
}
