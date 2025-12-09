<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use App\Models\Stock;
use App\Models\Vessel;
use Illuminate\Database\Eloquent\Collection;

class StockRepository
{
    public function getByVessel(Vessel $vessel, Company $company): ?Stock
    {
        return Stock::where('vessel_id', $vessel->id)
            ->where('company_id', $company->id)
            ->first();
    }

    public function updateStock(Vessel $vessel, Company $company, array $data): Stock
    {
        $stock = $this->getByVessel($vessel, $company);

        if (!$stock) {
            $stock = Stock::create([
                'vessel_id' => $vessel->id,
                'company_id' => $company->id,
                'total_quantity' => $data['total_quantity'] ?? 0,
                'sold_quantity' => $data['sold_quantity'] ?? 0,
                'remaining_quantity' => ($data['total_quantity'] ?? 0) - ($data['sold_quantity'] ?? 0),
            ]);
        } else {
            $stock->update([
                'total_quantity' => $data['total_quantity'] ?? $stock->total_quantity,
                'sold_quantity' => $data['sold_quantity'] ?? $stock->sold_quantity,
                'remaining_quantity' => ($data['total_quantity'] ?? $stock->total_quantity) - ($data['sold_quantity'] ?? $stock->sold_quantity),
            ]);
        }

        return $stock->fresh();
    }

    public function recordTransaction(array $data): \App\Models\StockTransaction
    {
        return \App\Models\StockTransaction::create($data);
    }

    public function getSummary(Company $company): Collection
    {
        return Stock::where('company_id', $company->id)
            ->with('vessel')
            ->get();
    }
}

