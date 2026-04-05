<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreatePostAction;
use App\Http\Requests\CreatePostRequest;
use App\Http\Resources\NetworkPostResource;
use App\Models\NetworkPost;
use App\Repositories\NetworkPostRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class NetworkPostController extends Controller
{
    public function __construct(
        private CreatePostAction $createPostAction,
        private NetworkPostRepository $repository
    ) {
    }

    public function store(CreatePostRequest $request): RedirectResponse
    {
        $this->createPostAction->execute(Auth::user(), $request->validated());

        return redirect()->back()
            ->with('success', 'Post created successfully');
    }

    public function like(NetworkPost $post): RedirectResponse
    {
        $this->repository->like($post, Auth::user());

        return redirect()->back();
    }

    public function comment(NetworkPost $post, Request $request): RedirectResponse
    {
        $request->validate(['comment' => 'required|string|max:1000']);

        $this->repository->comment($post, Auth::user(), $request->input('comment'));

        return redirect()->back()->with('success', 'Comment added');
    }

    public function share(NetworkPost $post, Request $request): RedirectResponse
    {
        $this->repository->share($post, Auth::user(), $request->input('comment'));

        return redirect()->back()->with('success', 'Post shared');
    }
}
