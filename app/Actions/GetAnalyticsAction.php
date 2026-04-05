<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Company;
use App\Repositories\AnalyticsSnapshotRepository;
use Carbon\Carbon;

class GetAnalyticsAction
{
    public function __construct(
        private BuildAnalyticsReportAction $buildAnalyticsReportAction,
        private AnalyticsSnapshotRepository $snapshotRepository
    ) {
    }

    /**
     * @param  array<string, mixed>|null  $filters
     * @return array{data: array, meta: array<string, mixed>}
     */
    public function execute(Company $company, ?array $filters = null): array
    {
        $days = (int) ($filters['days'] ?? 5);
        $days = max(1, min(90, $days));

        $startDate = isset($filters['start_date']) && $filters['start_date'] !== ''
            ? Carbon::parse($filters['start_date'])->startOfDay()
            : null;
        $endDate = isset($filters['end_date']) && $filters['end_date'] !== ''
            ? Carbon::parse($filters['end_date'])->endOfDay()
            : null;

        $hasCustomRange = $startDate !== null || $endDate !== null;

        if ($hasCustomRange) {
            $data = $this->buildAnalyticsReportAction->execute($company, $days, $startDate, $endDate);

            return [
                'data' => $data,
                'meta' => [
                    'source' => 'live',
                    'computed_at' => now()->toIso8601String(),
                    'persisted' => false,
                    'note' => 'Custom date range is computed on demand and not stored.',
                ],
            ];
        }

        $snapshot = $this->snapshotRepository->findForCompanyAndDays($company->id, $days);

        if ($snapshot !== null) {
            return [
                'data' => $snapshot->payload,
                'meta' => [
                    'source' => 'database',
                    'computed_at' => $snapshot->computed_at->toIso8601String(),
                    'persisted' => true,
                ],
            ];
        }

        $data = $this->buildAnalyticsReportAction->execute($company, $days, null, null);
        $this->snapshotRepository->upsertSnapshot($company, $days, $data);

        return [
            'data' => $data,
            'meta' => [
                'source' => 'computed',
                'computed_at' => now()->toIso8601String(),
                'persisted' => true,
                'note' => 'Snapshot created and saved for faster loads.',
            ],
        ];
    }
}
