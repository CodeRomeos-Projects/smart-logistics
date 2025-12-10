<?php

namespace App\Events;

use App\Models\Company;
use App\Models\CompanyOwnershipTransfer;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class OwnershipTransferRequested
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public CompanyOwnershipTransfer $transfer,
        public Company $company,
        public User $fromUser,
        public User $toUser
    ) {
    }
}
