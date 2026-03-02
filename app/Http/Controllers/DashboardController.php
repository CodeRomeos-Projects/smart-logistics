<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\GetAnalyticsAction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private GetAnalyticsAction $getAnalyticsAction
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Dashboard/Index');
    }

    public function analytics(Request $request): Response
    {
        $filters = $request->only(['start_date', 'end_date', 'days']);
        $analytics = $this->getAnalyticsAction->execute(Auth::user()->company, $filters);

        return Inertia::render('Dashboard/Analytics', [
            'analytics' => $analytics,
            'filters' => $filters,
        ]);
    }
}
