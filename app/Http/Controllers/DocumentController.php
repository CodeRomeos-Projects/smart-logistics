<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\UploadGatePassAction;
use App\Actions\UploadSaleBillAction;
use App\Http\Resources\DocumentResource;
use App\Models\Deal;
use App\Models\Vessel;
use App\Repositories\DocumentRepository;
use Illuminate\Http\RedirectResponse;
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

    public function uploadGatePass(\App\Http\Requests\UploadGatePassRequest $request, int $dealId): RedirectResponse
    {
        $deal = Deal::findOrFail($dealId);
        $document = $this->uploadGatePassAction->execute($deal, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'GatePass uploaded successfully');
    }

    public function uploadSaleBill(\App\Http\Requests\UploadSaleBillRequest $request, int $dealId): RedirectResponse
    {
        $deal = Deal::findOrFail($dealId);
        $document = $this->uploadSaleBillAction->execute(
            $deal,
            Auth::user(),
            $request->file('file'),
            $request->input('rate_per_mt')
        );

        return redirect()->back()->with('success', 'Sale bill uploaded successfully');
    }

    public function uploadPurchaseBill(\App\Http\Requests\UploadPurchaseBillRequest $request, int $dealId): RedirectResponse
    {
        $deal = Deal::findOrFail($dealId);
        $uploadAction = app(\App\Actions\UploadPurchaseBillAction::class);
        $document = $uploadAction->execute($deal, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'Purchase bill uploaded successfully');
    }

    public function uploadLPR(\App\Http\Requests\UploadLPRRequest $request): RedirectResponse
    {
        $vessel = Vessel::findOrFail($request->input('vessel_id'));
        $uploadAction = app(\App\Actions\UploadLPRAction::class);
        $document = $uploadAction->execute($vessel, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'LPR uploaded successfully');
    }
}
