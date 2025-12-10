<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\CompanyMember;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class RemoveMemberAction
{
    public function execute(CompanyMember $member, User $admin): bool
    {
        return DB::transaction(function () use ($member, $admin) {
            // Verify admin is company admin
            $adminMember = \App\Models\CompanyMember::where('company_id', $member->company_id)
                ->where('user_id', $admin->id)
                ->where('role', 'admin')
                ->where('status', 'approved')
                ->first();

            if (!$adminMember) {
                throw new \Exception('Only company admin can remove members');
            }

            // Cannot remove admin
            if ($member->role === 'admin') {
                throw new \Exception('Cannot remove admin member. Transfer ownership first.');
            }

            // Soft delete member
            return $member->delete();
        });
    }
}

