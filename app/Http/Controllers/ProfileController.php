<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\NetworkPost;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use App\Http\Resources\NetworkPostResource;

class ProfileController extends Controller
{
    public function show(int $id = null): Response
    {
        $userId = $id ?? Auth::id();
        $user = User::with(['company', 'followers', 'following'])->findOrFail($userId);
        
        $posts = NetworkPost::where('user_id', $user->id)
            ->latest()
            ->with(['user', 'company', 'interactions.user'])
            ->get();

        return Inertia::render('Profile/Show', [
            'profileUser' => $user,
            'isOwnProfile' => Auth::id() === $user->id,
            'isFollowing' => Auth::user()->isFollowing($user),
            'posts' => NetworkPostResource::collection($posts),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $user = Auth::user();

        $request->validate([
            'headline' => 'nullable|string|max:255',
            'bio' => 'nullable|string|max:1000',
            'avatar' => 'nullable|image|max:2048',
            'cover' => 'nullable|image|max:5120',
        ]);

        $data = $request->only(['headline', 'bio']);

        if ($request->hasFile('avatar')) {
            if ($user->avatar_path) {
                Storage::disk('public')->delete($user->avatar_path);
            }
            $data['avatar_path'] = $request->file('avatar')->store('avatars', 'public');
        }

        if ($request->hasFile('cover')) {
            if ($user->cover_path) {
                Storage::disk('public')->delete($user->cover_path);
            }
            $data['cover_path'] = $request->file('cover')->store('covers', 'public');
        }

        $user->update($data);

        return redirect()->back()->with('success', 'Profile updated successfully.');
    }
}
