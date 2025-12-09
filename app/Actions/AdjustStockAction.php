<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\StockAdjusted;
use App\Models\Stock;
use App\Models\User;
use App\Models\Vessel;
use App\Repositories\StockRepository;
use Illuminate\Support\Facades\DB;

class AdjustStockAction
{
    public function __construct(
        private StockRepository $stockRepository
    ) {
    }

    public function execute(Vessel $vessel, User $user, array $data): Stock
    {
        return DB::transaction(function () use ($vessel, $user, $data) {
            // Verify user is trader or GPGO
            if (!$user->isTrader() && !$user->isGPGO()) {
                throw new \Exception('Only traders and GPGO team can adjust stock');
            }

            // Update stock
            $stock = $this->stockRepository->updateStock($vessel, $user->company, $data);

            // Record transaction if provided
            if (isset($data['transaction'])) {
                $this->stockRepository->recordTransaction(array_merge($data['transaction'], [
                    'vessel_id' => $vessel->id,
                    'company_id' => $user->company_id,
                    'created_by' => $user->id,
                ]));
            }

            event(new StockAdjusted($stock, $vessel, $user));

            return $stock;
        });
    }
}

