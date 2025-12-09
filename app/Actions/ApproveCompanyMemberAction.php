<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\CompanyMemberApproved;
use App\Models\CompanyMember;
use App\Models\User;
use App\Repositories\CompanyMemberRepository;

class ApproveCompanyMemberAction
{
    public function __construct(
        private CompanyMemberRepository $companyMemberRepository
    ) {
    }

    public function execute(CompanyMember $member, User $approvedBy, bool $approve = true): bool
    {
        if ($approve) {
            $result = $this->companyMemberRepository->approveMember($member, $approvedBy);
            if ($result) {
                event(new CompanyMemberApproved($member, $approvedBy));
            }

            return $result;
        }

        return $this->companyMemberRepository->rejectMember($member, $approvedBy);
    }
}

