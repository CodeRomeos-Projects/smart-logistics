<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\MemberRoleUpdated;
use App\Models\CompanyMember;
use App\Models\User;
use App\Repositories\CompanyMemberRepository;
use Illuminate\Support\Facades\DB;

class UpdateMemberRoleAction
{
    public function __construct(
        private CompanyMemberRepository $memberRepository
    ) {
    }

    public function execute(CompanyMember $member, User $admin, array $data): bool
    {
        return DB::transaction(function () use ($member, $admin, $data) {
            // Verify admin is company admin
            $adminMember = \App\Models\CompanyMember::where('company_id', $member->company_id)
                ->where('user_id', $admin->id)
                ->where('role', 'admin')
                ->where('status', 'approved')
                ->first();

            if (!$adminMember) {
                throw new \Exception('Only company admin can update member roles');
            }

            // Update role
            $result = $this->memberRepository->updateRole(
                $member,
                $data['role'] ?? $member->role,
                $data['designation'] ?? $member->designation
            );

            if ($result) {
                event(new MemberRoleUpdated($member, $admin));
            }

            return $result;
        });
    }
}

