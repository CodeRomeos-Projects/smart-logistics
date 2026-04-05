<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\AnalyticsSnapshot;
use App\Models\Company;

class AnalyticsSnapshotRepository
{
    public function findForCompanyAndDays(int $companyId, int $days): ?AnalyticsSnapshot
    {
        return AnalyticsSnapshot::where('company_id', $companyId)
            ->where('days', $days)
            ->first();
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    public function upsertSnapshot(Company $company, int $days, array $payload): AnalyticsSnapshot
    {
        return AnalyticsSnapshot::updateOrCreate(
            [
                'company_id' => $company->id,
                'days' => $days,
            ],
            [
                'payload' => $payload,
                'computed_at' => now(),
            ]
        );
    }

    /**
     * @return \Illuminate\Database\Eloquent\Collection<int, AnalyticsSnapshot>
     */
    public function allForCompany(int $companyId): \Illuminate\Database\Eloquent\Collection
    {
        return AnalyticsSnapshot::where('company_id', $companyId)->get();
    }
}
