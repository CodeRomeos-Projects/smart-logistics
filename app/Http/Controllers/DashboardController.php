<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\GetAnalyticsAction;
use App\Http\Resources\NetworkPostResource;
use App\Repositories\NetworkPostRepository;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private GetAnalyticsAction $getAnalyticsAction,
        private NetworkPostRepository $networkPostRepository
    ) {
    }

    public function index(): Response
    {
        $posts = $this->networkPostRepository->getFeed(Auth::user())->load(['interactions.user']);

        return Inertia::render('Dashboard/Index', [
            'posts' => NetworkPostResource::collection($posts),
        ]);
    }

    public function analytics(Request $request): Response
    {
        $filters = $request->only(['start_date', 'end_date', 'days']);
        $result = $this->getAnalyticsAction->execute(Auth::user()->company, $filters);

        return Inertia::render('Dashboard/Analytics', [
            'analytics' => $result['data'],
            'reportMeta' => $result['meta'],
            'filters' => $filters,
        ]);
    }
}
