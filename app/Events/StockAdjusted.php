<?php

namespace App\Events;

use App\Models\Stock;
use App\Models\User;
use App\Models\Vessel;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class StockAdjusted
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public Stock $stock,
        public Vessel $vessel,
        public User $user
    ) {
    }
}
