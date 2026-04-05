<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\UploadGatePassAction;
use App\Actions\UploadSaleBillAction;
use App\Models\Deal;
use App\Models\Vessel;
use App\Repositories\DocumentRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

class DocumentController extends Controller
{
    public function __construct(
        private UploadGatePassAction $uploadGatePassAction,
        private UploadSaleBillAction $uploadSaleBillAction,
        private DocumentRepository $documentRepository
    ) {
    }

    public function uploadGatePass(\App\Http\Requests\UploadGatePassRequest $request, Deal $deal): RedirectResponse
    {
        $this->uploadGatePassAction->execute($deal, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'GatePass uploaded successfully');
    }

    public function uploadSaleBill(\App\Http\Requests\UploadSaleBillRequest $request, Deal $deal): RedirectResponse
    {
        $this->uploadSaleBillAction->execute(
            $deal,
            Auth::user(),
            $request->file('file'),
            $request->input('rate_per_mt')
        );

        return redirect()->back()->with('success', 'Sale bill uploaded successfully');
    }

    public function uploadPurchaseBill(\App\Http\Requests\UploadPurchaseBillRequest $request, Deal $deal): RedirectResponse
    {
        $uploadAction = app(\App\Actions\UploadPurchaseBillAction::class);
        $uploadAction->execute($deal, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'Purchase bill uploaded successfully');
    }

    public function uploadLPR(\App\Http\Requests\UploadLPRRequest $request): RedirectResponse
    {
        $vessel = Vessel::query()->where('uuid', $request->input('vessel_uuid'))->firstOrFail();
        $uploadAction = app(\App\Actions\UploadLPRAction::class);
        $uploadAction->execute($vessel, Auth::user(), $request->file('file'));

        return redirect()->back()->with('success', 'LPR uploaded successfully');
    }
}
