<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Company;
use App\Repositories\AnalyticsRepository;
use Carbon\Carbon;

class GetAnalyticsAction
{
    public function __construct(
        private AnalyticsRepository $analyticsRepository
    ) {
    }

    public function execute(Company $company, ?array $filters = null): array
    {
        $startDate = isset($filters['start_date'])
            ? Carbon::parse($filters['start_date'])
            : null;
        $endDate = isset($filters['end_date'])
            ? Carbon::parse($filters['end_date'])
            : null;
        $days = $filters['days'] ?? 5;

        return [
            'loading_overview' => $this->analyticsRepository->getLoadingOverview($company, $days),
            'stock_overview' => $this->analyticsRepository->getStockOverview($company),
            'deal_stats' => $this->analyticsRepository->getDealStats($company, $startDate, $endDate),
            'payment_summary' => $this->analyticsRepository->getPaymentSummary($company),
        ];
    }
}

