<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateDealAction;
use App\Actions\SetConfirmationStatusAction;
use App\Http\Requests\CreateDealRequest;
use App\Http\Resources\DealResource;
use App\Actions\GetDealChainAction;
use App\Models\Company;
use App\Models\Deal;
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
        $validated = $request->validated();
        $seller = Company::query()->where('uuid', $validated['seller_company_uuid'])->firstOrFail();
        $validated['seller_company_id'] = $seller->id;
        unset($validated['seller_company_uuid']);

        if (! empty($validated['buyer_company_uuid'] ?? null)) {
            $buyer = Company::query()->where('uuid', $validated['buyer_company_uuid'])->firstOrFail();
            $validated['buyer_company_id'] = $buyer->id;
        }
        unset($validated['buyer_company_uuid']);

        $deal = $this->createDealAction->execute(Auth::user(), $validated);

        return redirect()->route('deals.show', $deal)
            ->with('success', 'Deal created successfully');
    }

    public function show(Deal $deal): Response
    {
        $deal->load([
            'vessel',
            'buyer',
            'seller',
            'creator',
            'documents',
            'payments.transactions.createdBy',
        ]);

        // Check access via chain
        $hasAccess = $this->chainRepository->getVisibleDeals(Auth::user()->company_id)
            ->contains('id', $deal->id);

        if (! $hasAccess) {
            abort(403, 'You do not have access to this deal');
        }

        return Inertia::render('Deals/Show', [
            'deal' => (new DealResource($deal))->resolve(),
        ]);
    }

    public function chain(Deal $deal): \Illuminate\Http\JsonResponse
    {
        $payload = $this->getDealChainAction->buildChainResponse($deal, Auth::user()->company);

        if ($payload === null) {
            abort(403, 'You do not have access to this deal chain');
        }

        return response()->json($payload);
    }

    public function updateConfirmationStatus(\App\Http\Requests\SetConfirmationStatusRequest $request, Deal $deal): RedirectResponse
    {
        $this->setConfirmationStatusAction->execute($deal, Auth::user(), $request->input('confirmation_status'));

        return redirect()->back()->with('success', 'Confirmation status updated');
    }
}
