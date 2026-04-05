<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use App\Models\NetworkPost;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class NetworkPostRepository
{
    public function create(User $user, Company $company, array $data): NetworkPost
    {
        return NetworkPost::create([
            'user_id' => $user->id,
            'company_id' => $company->id,
            'content' => $data['content'],
            'image_paths' => $data['image_paths'] ?? null,
        ]);
    }

    public function getFeed(Company $company, int $limit = 20): Collection
    {
        // Get posts from connected companies and own company
        $connectedCompanyIds = \App\Models\Connection::where('company_id', $company->id)
            ->where('status', 'active')
            ->pluck('connected_company_id')
            ->push($company->id)
            ->unique();

        return NetworkPost::whereIn('company_id', $connectedCompanyIds)
            ->latest()
            ->limit($limit)
            ->with(['user', 'company', 'interactions.user'])
            ->get();
    }

    public function like(NetworkPost $post, User $user): bool
    {
        $interaction = $post->interactions()
            ->where('user_id', $user->id)
            ->where('interaction_type', 'like')
            ->first();

        if ($interaction) {
            $interaction->delete();
            $post->decrement('likes_count');
            return false; // Unliked
        }

        $post->interactions()->create([
            'user_id' => $user->id,
            'interaction_type' => 'like',
        ]);
        $post->increment('likes_count');
        return true; // Liked
    }

    public function comment(NetworkPost $post, User $user, string $comment): void
    {
        $post->interactions()->create([
            'user_id' => $user->id,
            'interaction_type' => 'comment',
            'comment_text' => $comment,
        ]);
        $post->increment('comments_count');
    }

    public function share(NetworkPost $post, User $user, ?string $comment = null): void
    {
        $post->interactions()->create([
            'user_id' => $user->id,
            'interaction_type' => 'share',
            'comment_text' => $comment,
        ]);
        $post->increment('shares_count');
    }
}

