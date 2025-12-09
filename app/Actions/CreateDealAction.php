<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\DealCreated;
use App\Models\Deal;
use App\Models\User;
use App\Repositories\DealRepository;
use App\Repositories\DealChainRepository;
use App\Repositories\VesselRepository;
use Illuminate\Support\Facades\DB;

class CreateDealAction
{
    public function __construct(
        private DealRepository $dealRepository,
        private VesselRepository $vesselRepository,
        private DealChainRepository $chainRepository
    ) {
    }

    public function execute(User $user, array $data): Deal
    {
        return DB::transaction(function () use ($user, $data) {
            // Get or create vessel
            $vessel = $this->vesselRepository->findOrCreate($data['vessel_name']);

            // Auto-fill buyer for End Users
            $buyerId = $user->isEndUser() ? $user->id : ($data['buyer_id'] ?? null);
            $buyerCompanyId = $user->isEndUser() ? $user->company_id : ($data['buyer_company_id'] ?? null);

            // Create deal
            $deal = $this->dealRepository->create([
                'truck_number' => $data['truck_number'],
                'vessel_id' => $vessel->id,
                'creator_id' => $user->id,
                'creator_company_id' => $user->company_id,
                'buyer_id' => $buyerId,
                'buyer_company_id' => $buyerCompanyId,
                'seller_id' => $data['seller_id'] ?? null,
                'seller_company_id' => $data['seller_company_id'] ?? null,
                'sharing_status' => 'pending',
                'remarks' => $data['remarks'] ?? null,
            ]);

            // Build chain entry
            $this->chainRepository->buildChain($deal);

            event(new DealCreated($deal, $user));

            return $deal;
        });
    }
}

