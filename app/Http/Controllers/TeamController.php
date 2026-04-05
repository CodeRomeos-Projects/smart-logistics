<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\ApproveCompanyMemberAction;
use App\Actions\ApproveOwnershipTransferAction;
use App\Actions\RemoveMemberAction;
use App\Actions\RequestOwnershipTransferAction;
use App\Actions\UpdateMemberRoleAction;
use App\Http\Requests\RequestOwnershipTransferRequest;
use App\Http\Requests\UpdateMemberRoleRequest;
use App\Models\CompanyMember;
use App\Models\CompanyOwnershipTransfer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class TeamController extends Controller
{
    public function __construct(
        private RequestOwnershipTransferAction $requestTransferAction,
        private ApproveOwnershipTransferAction $approveTransferAction,
        private ApproveCompanyMemberAction $approveMemberAction,
        private UpdateMemberRoleAction $updateRoleAction,
        private RemoveMemberAction $removeMemberAction
    ) {
    }

    public function index(): Response
    {
        $company = Auth::user()->company;

        $members = $company->approvedMembers()->with('user')->get();
        $pendingMembers = $company->pendingMembers()->with('user')->get();
        $pendingTransfers = CompanyOwnershipTransfer::where('company_id', $company->id)
            ->where('status', 'pending')
            ->with(['fromUser', 'toUser'])
            ->get();

        return Inertia::render('Team/Index', [
            'members' => $members,
            'pendingMembers' => $pendingMembers,
            'pendingTransfers' => $pendingTransfers,
            'isAdmin' => Auth::user()->isAdmin(),
            'companyId' => $company->id,
        ]);
    }

    public function requestOwnershipTransfer(RequestOwnershipTransferRequest $request): RedirectResponse
    {
        $toUser = \App\Models\User::findOrFail($request->input('to_user_id'));

        $this->requestTransferAction->execute(
            Auth::user()->company,
            Auth::user(),
            $toUser
        );

        return redirect()->back()->with('success', 'Ownership transfer requested');
    }

    public function approveOwnershipTransfer(int $id, Request $request): RedirectResponse
    {
        $request->validate(['approve' => 'required|boolean']);

        $transfer = CompanyOwnershipTransfer::findOrFail($id);
        $this->approveTransferAction->execute($transfer, Auth::user(), $request->input('approve'));

        $message = $request->input('approve')
            ? 'Ownership transfer approved'
            : 'Ownership transfer rejected';

        return redirect()->back()->with('success', $message);
    }

    public function updateMember(UpdateMemberRoleRequest $request, int $id): RedirectResponse
    {
        $member = CompanyMember::findOrFail($id);
        $this->updateRoleAction->execute($member, Auth::user(), $request->validated());

        return redirect()->back()->with('success', 'Member role updated');
    }

    public function removeMember(int $id): RedirectResponse
    {
        $member = CompanyMember::findOrFail($id);
        $this->removeMemberAction->execute($member, Auth::user());

        return redirect()->back()->with('success', 'Member removed');
    }

    public function approveMember(int $id, Request $request): RedirectResponse
    {
        $request->validate(['approve' => 'required|boolean']);

        $member = CompanyMember::findOrFail($id);
        $this->approveMemberAction->execute($member, Auth::user(), $request->input('approve'));

        $message = $request->input('approve')
            ? 'Member approved'
            : 'Member rejected';

        return redirect()->back()->with('success', $message);
    }
}
