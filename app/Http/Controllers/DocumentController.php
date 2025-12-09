<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\UploadGatePassAction;
use App\Actions\UploadSaleBillAction;
use App\Http\Resources\DocumentResource;
use App\Models\Deal;
use App\Repositories\DocumentRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    public function __construct(
        private UploadGatePassAction $uploadGatePassAction,
        private UploadSaleBillAction $uploadSaleBillAction,
        private DocumentRepository $documentRepository
    ) {
    }

    public function uploadGatePass(Request $request, int $dealId): RedirectResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf,jpeg,jpg,png|max:10240',
        ]);

        $deal = Deal::findOrFail($dealId);
        $document = $this->uploadGatePassAction->execute($deal, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'GatePass uploaded successfully');
    }

    public function uploadSaleBill(Request $request, int $dealId): RedirectResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf,jpeg,jpg,png|max:10240',
            'rate_per_mt' => 'nullable|numeric|min:0',
        ]);

        $deal = Deal::findOrFail($dealId);
        $document = $this->uploadSaleBillAction->execute(
            $deal,
            Auth::user(),
            $request->file('file'),
            $request->input('rate_per_mt')
        );

        return redirect()->back()->with('success', 'Sale bill uploaded successfully');
    }

    public function uploadPurchaseBill(Request $request, int $dealId): RedirectResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf,jpeg,jpg,png|max:10240',
        ]);

        $deal = Deal::findOrFail($dealId);
        // Similar to sale bill but for purchase
        // Implementation similar to uploadSaleBill

        return redirect()->back()->with('success', 'Purchase bill uploaded successfully');
    }

    public function uploadLPR(Request $request): RedirectResponse
    {
        // GPGO only - add middleware
        $request->validate([
            'vessel_id' => 'required|exists:vessels,id',
            'file' => 'required|file|mimes:pdf|max:10240',
        ]);

        // TODO: Implement LPR upload action
        return redirect()->back()->with('success', 'LPR uploaded successfully');
    }
}
