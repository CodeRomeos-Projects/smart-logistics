<?php

namespace App\Events;

use App\Models\Deal;
use App\Models\Document;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PurchaseBillUploaded
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public Document $document,
        public Deal $deal,
        public User $user
    ) {
    }
}
