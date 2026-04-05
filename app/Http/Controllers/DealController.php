<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateDealAction;
use App\Actions\SetConfirmationStatusAction;
use App\Http\Requests\CreateDealRequest;
use App\Http\Resources\DealResource;
use App\Actions\GetDealChainAction;
use App\Repositories\DealChainRepository;
use App\Repositories\DealRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DealController extends Controller
{
    public function __construct(
        private CreateDealAction $createDealAction,
        private DealRepository $dealRepository,
        private DealChainRepository $chainRepository,
        private SetConfirmationStatusAction $setConfirmationStatusAction,
        private GetDealChainAction $getDealChainAction
    ) {
    }

    public function index(): Response
    {
        $deals = $this->dealRepository->getByCompany(Auth::user()->company);

        return Inertia::render('Deals/Index', [
            'deals' => DealResource::collection($deals),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Deals/Create', [
            'user_type' => Auth::user()->user_type,
        ]);
    }

    public function store(CreateDealRequest $request): RedirectResponse
    {
        $deal = $this->createDealAction->execute(Auth::user(), $request->validated());

        return redirect()->route('deals.show', $deal->id)
            ->with('success', 'Deal created successfully');
    }

    public function show(int $id): Response
    {
        $deal = \App\Models\Deal::with([
            'vessel',
            'buyer',
            'seller',
            'creator',
            'documents',
            'payments.transactions.createdBy',
        ])
            ->findOrFail($id);

        // Check access via chain
        $hasAccess = $this->chainRepository->getVisibleDeals(Auth::user()->company_id)
            ->contains('id', $deal->id);

        if (!$hasAccess) {
            abort(403, 'You do not have access to this deal');
        }

        return Inertia::render('Deals/Show', [
            'deal' => new DealResource($deal),
        ]);
    }

    public function chain(int $id): \Illuminate\Http\JsonResponse
    {
        $deal = \App\Models\Deal::findOrFail($id);
        $payload = $this->getDealChainAction->buildChainResponse($deal, Auth::user()->company);

        if ($payload === null) {
            abort(403, 'You do not have access to this deal chain');
        }

        return response()->json($payload);
    }

    public function updateConfirmationStatus(\App\Http\Requests\SetConfirmationStatusRequest $request, int $id): RedirectResponse
    {
        $deal = \App\Models\Deal::findOrFail($id);
        $this->setConfirmationStatusAction->execute($deal, Auth::user(), $request->input('confirmation_status'));

        return redirect()->back()->with('success', 'Confirmation status updated');
    }
}
