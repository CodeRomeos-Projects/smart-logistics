<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\NetworkPost;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Resources\NetworkPostResource;

class ProfileController extends Controller
{
    public function me(): Response
    {
        $user = Auth::user();
        assert($user instanceof User);

        return $this->renderProfile($user);
    }

    public function show(User $user): Response
    {
        return $this->renderProfile($user);
    }

    private function renderProfile(User $profileUser): Response
    {
        $posts = NetworkPost::where('user_id', $profileUser->id)
            ->latest()
            ->with(['user', 'company', 'interactions.user'])
            ->get();

        return Inertia::render('Profile/Show', [
            'profileUser' => $profileUser,
            'isOwnProfile' => Auth::id() === $profileUser->id,
            'isFollowing' => Auth::user()->isFollowing($profileUser),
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
