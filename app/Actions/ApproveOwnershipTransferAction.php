<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\OwnershipTransferred;
use App\Models\Company;
use App\Models\CompanyOwnershipTransfer;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class ApproveOwnershipTransferAction
{
    public function execute(CompanyOwnershipTransfer $transfer, User $approvedBy, bool $approve = true): bool
    {
        return DB::transaction(function () use ($transfer, $approvedBy, $approve) {
            // Verify approvedBy is current admin
            if ($transfer->company->admin_user_id !== $approvedBy->id) {
                throw new \Exception('Only current admin can approve ownership transfer');
            }

            if ($approve) {
                // Update transfer status
                $transfer->update([
                    'status' => 'approved',
                    'approved_by' => $approvedBy->id,
                ]);

                // Transfer ownership
                $transfer->company->update([
                    'admin_user_id' => $transfer->to_user_id,
                ]);

                // Update member roles
                \App\Models\CompanyMember::where('company_id', $transfer->company_id)
                    ->where('user_id', $transfer->from_user_id)
                    ->update(['role' => 'employee']);

                \App\Models\CompanyMember::where('company_id', $transfer->company_id)
                    ->where('user_id', $transfer->to_user_id)
                    ->update(['role' => 'admin']);

                // Complete transfer
                $transfer->update([
                    'status' => 'completed',
                    'completed_at' => now(),
                ]);

                event(new OwnershipTransferred($transfer, $transfer->company));

                return true;
            } else {
                // Reject transfer
                $transfer->update([
                    'status' => 'rejected',
                    'approved_by' => $approvedBy->id,
                ]);

                return false;
            }
        });
    }
}

