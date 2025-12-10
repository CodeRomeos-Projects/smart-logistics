<?php

namespace App\Events;

use App\Models\Document;
use App\Models\User;
use App\Models\Vessel;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class LPRUploaded
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public Document $document,
        public Vessel $vessel,
        public User $user
    ) {
    }
}
