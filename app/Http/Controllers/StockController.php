<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\AdjustLiftingAction;
use App\Actions\AdjustStockAction;
use App\Http\Requests\AdjustLiftingRequest;
use App\Http\Requests\AdjustStockRequest;
use App\Http\Resources\StockResource;
use App\Http\Resources\LiftingResource;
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

        return Inertia::render('stock/index', [
            'stock' => StockResource::collection($stockSummary),
            'liftings' => LiftingResource::collection($liftings),
            'activeTab' => $tab,
        ]);
    }

    public function adjust(AdjustStockRequest $request): RedirectResponse
    {
        $vessel = Vessel::findOrFail($request->input('vessel_id'));

        $this->adjustStockAction->execute(
            $vessel,
            Auth::user(),
            $request->validated()
        );

        return redirect()->back()->with('success', 'Stock adjusted successfully');
    }

    public function show(int $id): Response
    {
        $vessel = Vessel::with(['stock', 'deals'])->findOrFail($id);
        $view = request()->input('view', 'purchase'); // purchase or sale

        $stock = $this->stockRepository->getByVessel($vessel, Auth::user()->company);

        // Get transactions based on view
        $transactions = \App\Models\StockTransaction::where('vessel_id', $vessel->id)
            ->where('company_id', Auth::user()->company_id)
            ->where('transaction_type', $view === 'purchase' ? 'purchase' : 'sale')
            ->with('partyCompany')
            ->latest()
            ->get();

        return Inertia::render('stock/vessel-detail', [
            'vessel' => $vessel,
            'stock' => $stock,
            'transactions' => $transactions,
            'view' => $view,
        ]);
    }

    public function lifting(): Response
    {
        $liftings = $this->liftingRepository->getByVessel(null, Auth::user()->company_id);

        return Inertia::render('stock/lifting', [
            'liftings' => LiftingResource::collection($liftings),
        ]);
    }

    public function adjustLifting(AdjustLiftingRequest $request): RedirectResponse
    {
        $vessel = Vessel::findOrFail($request->input('vessel_id'));

        $this->adjustLiftingAction->execute(
            $vessel,
            Auth::user(),
            $request->validated()
        );

        return redirect()->back()->with('success', 'Lifting adjusted successfully');
    }
}
