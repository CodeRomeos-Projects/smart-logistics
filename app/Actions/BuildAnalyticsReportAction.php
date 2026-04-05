<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Company;
use App\Repositories\AnalyticsRepository;
use Carbon\Carbon;

class BuildAnalyticsReportAction
{
    public function __construct(
        private AnalyticsRepository $analyticsRepository
    ) {
    }

    /**
     * @return array{
     *   loading_overview: array,
     *   stock_overview: array,
     *   deal_stats: array,
     *   payment_summary: array
     * }
     */
    public function execute(
        Company $company,
        int $days,
        ?Carbon $startDate = null,
        ?Carbon $endDate = null
    ): array {
        $days = max(1, min(90, $days));

        return [
            'loading_overview' => $this->analyticsRepository->getLoadingOverview($company, $days),
            'stock_overview' => $this->analyticsRepository->getStockOverview($company),
            'deal_stats' => $this->analyticsRepository->getDealStats($company, $startDate, $endDate),
            'payment_summary' => $this->analyticsRepository->getPaymentSummary($company),
        ];
    }
}
