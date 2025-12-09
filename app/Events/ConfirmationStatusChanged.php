<?php

namespace App\Events;

use App\Models\Deal;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ConfirmationStatusChanged
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public Deal $deal,
        public User $user,
        public string $status
    ) {
    }
}
