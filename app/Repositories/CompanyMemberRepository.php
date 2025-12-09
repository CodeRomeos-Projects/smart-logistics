<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use App\Models\CompanyMember;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class CompanyMemberRepository
{
    public function createMemberRequest(Company $company, User $user, array $data): CompanyMember
    {
        return CompanyMember::create([
            'company_id' => $company->id,
            'user_id' => $user->id,
            'role' => $data['role'] ?? 'employee',
            'designation' => $data['designation'] ?? null,
            'status' => 'pending',
            'requested_at' => now(),
        ]);
    }

    public function approveMember(CompanyMember $member, User $approvedBy): bool
    {
        return $member->update([
            'status' => 'approved',
            'approved_at' => now(),
            'approved_by' => $approvedBy->id,
        ]);
    }

    public function rejectMember(CompanyMember $member, User $rejectedBy, ?string $reason = null): bool
    {
        return $member->update([
            'status' => 'rejected',
            'approved_by' => $rejectedBy->id,
        ]);
    }

    public function getPendingMembers(Company $company): Collection
    {
        return $company->pendingMembers()->with('user')->get();
    }

    public function getApprovedMembers(Company $company): Collection
    {
        return $company->approvedMembers()->with('user')->get();
    }

    public function findByCompanyAndUser(Company $company, User $user): ?CompanyMember
    {
        return CompanyMember::where('company_id', $company->id)
            ->where('user_id', $user->id)
            ->first();
    }

    public function updateRole(CompanyMember $member, string $role, ?string $designation = null): bool
    {
        return $member->update([
            'role' => $role,
            'designation' => $designation ?? $member->designation,
        ]);
    }
}

