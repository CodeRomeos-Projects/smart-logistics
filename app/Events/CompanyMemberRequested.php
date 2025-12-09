<?php

namespace App\Events;

use App\Models\Company;
use App\Models\CompanyMember;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class CompanyMemberRequested
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public CompanyMember $member,
        public Company $company,
        public User $user
    ) {
    }
}
