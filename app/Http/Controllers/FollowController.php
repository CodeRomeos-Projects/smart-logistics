<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\JsonResponse;

class FollowController extends Controller
{
    public function toggle(int $id): JsonResponse
    {
        $userToFollow = User::findOrFail($id);
        $currentUser = Auth::user();

        if ($currentUser->id === $userToFollow->id) {
            return response()->json(['error' => 'You cannot follow yourself.'], 400);
        }

        if ($currentUser->isFollowing($userToFollow)) {
            $currentUser->following()->detach($userToFollow->id);
            return response()->json(['following' => false]);
        } else {
            $currentUser->following()->attach($userToFollow->id);
            return response()->json(['following' => true]);
        }
    }
}
