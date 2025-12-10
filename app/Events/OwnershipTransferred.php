<?php

namespace App\Events;

use App\Models\Company;
use App\Models\CompanyOwnershipTransfer;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class OwnershipTransferred
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public CompanyOwnershipTransfer $transfer,
        public Company $company
    ) {
    }
}
