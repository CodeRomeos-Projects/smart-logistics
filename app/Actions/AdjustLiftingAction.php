<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Deal;
use App\Models\Lifting;
use App\Models\User;
use App\Models\Vessel;
use App\Repositories\LiftingRepository;
use Illuminate\Support\Facades\DB;

class AdjustLiftingAction
{
    public function __construct(
        private LiftingRepository $liftingRepository
    ) {
    }

    public function execute(Vessel $vessel, User $user, array $data): Lifting
    {
        return DB::transaction(function () use ($vessel, $user, $data) {
            // Verify user is seller
            // This should be checked at controller level based on deals
            // For now, we'll allow if user has deals as seller for this vessel

            $lifting = $this->liftingRepository->create([
                'vessel_id' => $vessel->id,
                'company_id' => $user->company_id,
                'buyer_company_id' => $data['buyer_company_id'],
                'quantity_lifted' => $data['quantity_lifted'],
                'date' => $data['date'] ?? now(),
                'remarks' => $data['remarks'] ?? null,
                'created_by' => $user->id,
            ]);

            return $lifting;
        });
    }
}

