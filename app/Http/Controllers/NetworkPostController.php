<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreatePostAction;
use App\Http\Requests\CreatePostRequest;
use App\Http\Resources\NetworkPostResource;
use App\Repositories\NetworkPostRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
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
        $post = $this->createPostAction->execute(Auth::user(), $request->validated());

        return redirect()->back()
            ->with('success', 'Post created successfully');
    }

    public function like(int $id): JsonResponse
    {
        $post = \App\Models\NetworkPost::findOrFail($id);
        $liked = $this->repository->like($post, Auth::user());

        return response()->json(['liked' => $liked]);
    }

    public function comment(int $id, \Illuminate\Http\Request $request): JsonResponse
    {
        $request->validate(['comment' => 'required|string|max:1000']);

        $post = \App\Models\NetworkPost::findOrFail($id);
        $this->repository->comment($post, Auth::user(), $request->input('comment'));

        return response()->json(['success' => true]);
    }

    public function share(int $id, \Illuminate\Http\Request $request): JsonResponse
    {
        $post = \App\Models\NetworkPost::findOrFail($id);
        $this->repository->share($post, Auth::user(), $request->input('comment'));

        return response()->json(['success' => true]);
    }
}
