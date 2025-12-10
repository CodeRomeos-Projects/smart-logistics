<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\OwnershipTransferRequested;
use App\Models\Company;
use App\Models\CompanyOwnershipTransfer;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class RequestOwnershipTransferAction
{
    public function execute(Company $company, User $fromUser, User $toUser): CompanyOwnershipTransfer
    {
        return DB::transaction(function () use ($company, $fromUser, $toUser) {
            // Verify fromUser is admin
            $fromMember = \App\Models\CompanyMember::where('company_id', $company->id)
                ->where('user_id', $fromUser->id)
                ->where('role', 'admin')
                ->where('status', 'approved')
                ->first();

            if (!$fromMember) {
                throw new \Exception('Only company admin can request ownership transfer');
            }

            // Verify toUser is member of company
            $toMember = \App\Models\CompanyMember::where('company_id', $company->id)
                ->where('user_id', $toUser->id)
                ->where('status', 'approved')
                ->first();

            if (!$toMember) {
                throw new \Exception('Target user must be an approved member of the company');
            }

            // Create transfer request
            $transfer = CompanyOwnershipTransfer::create([
                'company_id' => $company->id,
                'from_user_id' => $fromUser->id,
                'to_user_id' => $toUser->id,
                'status' => 'pending',
            ]);

            event(new OwnershipTransferRequested($transfer, $company, $fromUser, $toUser));

            return $transfer;
        });
    }
}

