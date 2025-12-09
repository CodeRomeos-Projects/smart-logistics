<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\ConfirmationStatusChanged;
use App\Models\Deal;
use App\Models\User;
use App\Repositories\DealRepository;
use Illuminate\Support\Facades\DB;

class SetConfirmationStatusAction
{
    public function __construct(
        private DealRepository $dealRepository
    ) {
    }

    public function execute(Deal $deal, User $user, string $status): Deal
    {
        return DB::transaction(function () use ($deal, $user, $status) {
            // Verify user is trader
            if (!$user->isTrader()) {
                throw new \Exception('Only traders can set confirmation status');
            }

            // Verify user owns the deal
            if ($deal->creator_company_id !== $user->company_id) {
                throw new \Exception('You can only set confirmation status for your own deals');
            }

            $deal->update(['confirmation_status' => $status]);

            event(new ConfirmationStatusChanged($deal, $user, $status));

            return $deal->fresh();
        });
    }
}

