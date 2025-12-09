<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\CompanyMemberRequested;
use App\Models\Company;
use App\Models\User;
use App\Repositories\CompanyMemberRepository;

class RequestCompanyMembershipAction
{
    public function __construct(
        private CompanyMemberRepository $companyMemberRepository
    ) {
    }

    public function execute(Company $company, User $user, array $data): void
    {
        $member = $this->companyMemberRepository->createMemberRequest($company, $user, $data);

        event(new CompanyMemberRequested($member, $company, $user));
    }
}

