<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Lifting;
use App\Models\Vessel;
use Illuminate\Database\Eloquent\Collection;

class LiftingRepository
{
    public function create(array $data): Lifting
    {
        return Lifting::create($data);
    }

    public function getByVessel(Vessel $vessel, int $companyId): Collection
    {
        return Lifting::where('vessel_id', $vessel->id)
            ->where('company_id', $companyId)
            ->with('buyerCompany')
            ->latest()
            ->get();
    }

    public function getSummary(Vessel $vessel, int $companyId): array
    {
        $liftings = $this->getByVessel($vessel, $companyId);

        return [
            'total_lifted' => $liftings->sum('quantity_lifted'),
            'count' => $liftings->count(),
        ];
    }
}

