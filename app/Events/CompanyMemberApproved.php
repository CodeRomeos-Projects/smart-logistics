<?php

namespace App\Events;

use App\Models\CompanyMember;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class CompanyMemberApproved
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public CompanyMember $member,
        public User $approvedBy
    ) {
    }
}
