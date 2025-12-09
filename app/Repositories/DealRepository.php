<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use App\Models\Deal;
use Illuminate\Database\Eloquent\Collection;

class DealRepository
{
    public function create(array $data): Deal
    {
        return Deal::create($data);
    }

    public function getByCompany(Company $company, array $filters = []): Collection
    {
        $query = Deal::where(function ($q) use ($company) {
            $q->where('buyer_company_id', $company->id)
              ->orWhere('seller_company_id', $company->id)
              ->orWhere('creator_company_id', $company->id);
        });

        if (isset($filters['status'])) {
            $query->where('sharing_status', $filters['status']);
        }

        return $query->latest()->with(['vessel', 'buyer', 'seller', 'creator'])->get();
    }

    public function cancel(Deal $deal, ?string $reason = null): bool
    {
        return $deal->update([
            'sharing_status' => 'cancelled',
            'cancelled_at' => now(),
        ]);
    }

    public function reactivate(Deal $deal): bool
    {
        return $deal->update([
            'sharing_status' => 'shared',
            'cancelled_at' => null,
        ]);
    }
}

