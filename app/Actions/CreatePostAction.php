<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\PostCreated;
use App\Models\NetworkPost;
use App\Models\User;
use App\Repositories\NetworkPostRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class CreatePostAction
{
    public function __construct(
        private NetworkPostRepository $repository
    ) {
    }

    public function execute(User $user, array $data): NetworkPost
    {
        return DB::transaction(function () use ($user, $data) {
            // Handle image uploads
            $imagePaths = [];
            if (isset($data['images']) && is_array($data['images'])) {
                foreach ($data['images'] as $image) {
                    if ($image instanceof UploadedFile) {
                        $path = $image->store("network/posts/{$user->company_id}", 'public');
                        $imagePaths[] = $path;
                    }
                }
            }

            $post = $this->repository->create($user, $user->company, [
                'content' => $data['content'],
                'image_paths' => !empty($imagePaths) ? $imagePaths : null,
            ]);

            event(new PostCreated($post, $user));

            return $post;
        });
    }
}

