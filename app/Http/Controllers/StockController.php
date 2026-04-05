<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\AdjustLiftingAction;
use App\Actions\AdjustStockAction;
use App\Http\Requests\AdjustLiftingRequest;
use App\Http\Requests\AdjustStockRequest;
use App\Http\Resources\LiftingResource;
use App\Http\Resources\StockResource;
use App\Models\Company;
use App\Models\Vessel;
use App\Repositories\LiftingRepository;
use App\Repositories\StockRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class StockController extends Controller
{
    public function __construct(
        private AdjustStockAction $adjustStockAction,
        private AdjustLiftingAction $adjustLiftingAction,
        private StockRepository $stockRepository,
        private LiftingRepository $liftingRepository
    ) {
    }

    public function index(Request $request): Response
    {
        $tab = $request->input('tab', 'stock'); // stock or lifting

        $stockSummary = $this->stockRepository->getSummary(Auth::user()->company);

        $liftings = $tab === 'lifting'
            ? $this->liftingRepository->getByVessel(null, Auth::user()->company_id)
            : collect();

        return Inertia::render('Stock/Index', [
            'stock' => StockResource::collection($stockSummary),
            'liftings' => LiftingResource::collection($liftings),
            'activeTab' => $tab,
        ]);
    }

    public function adjust(AdjustStockRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $vessel = Vessel::query()->where('uuid', $data['vessel_uuid'])->firstOrFail();
        unset($data['vessel_uuid']);

        if (isset($data['transaction']['party_company_uuid'])) {
            $company = Company::query()->where('uuid', $data['transaction']['party_company_uuid'])->firstOrFail();
            $data['transaction']['party_company_id'] = $company->id;
            unset($data['transaction']['party_company_uuid']);
        }

        $this->adjustStockAction->execute(
            $vessel,
            Auth::user(),
            $data
        );

        return redirect()->back()->with('success', 'Stock adjusted successfully');
    }

    public function show(Vessel $vessel): Response
    {
        $vessel->load(['stock', 'deals']);
        $view = request()->input('view', 'purchase'); // purchase or sale

        $stock = $this->stockRepository->getByVessel($vessel, Auth::user()->company);

        $transactions = \App\Models\StockTransaction::where('vessel_id', $vessel->id)
            ->where('company_id', Auth::user()->company_id)
            ->where('transaction_type', $view === 'purchase' ? 'purchase' : 'sale')
            ->with('partyCompany')
            ->latest()
            ->get();

        return Inertia::render('Stock/VesselDetail', [
            'vessel' => $vessel,
            'stock' => $stock,
            'transactions' => $transactions,
            'view' => $view,
        ]);
    }

    public function lifting(): RedirectResponse
    {
        return redirect()->route('stock.index', ['tab' => 'lifting']);
    }

    public function adjustLifting(AdjustLiftingRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $vessel = Vessel::query()->where('uuid', $data['vessel_uuid'])->firstOrFail();
        $buyer = Company::query()->where('uuid', $data['buyer_company_uuid'])->firstOrFail();
        unset($data['vessel_uuid'], $data['buyer_company_uuid']);
        $data['buyer_company_id'] = $buyer->id;

        $this->adjustLiftingAction->execute(
            $vessel,
            Auth::user(),
            $data
        );

        return redirect()->back()->with('success', 'Lifting adjusted successfully');
    }
}
