<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Actions\BuildAnalyticsReportAction;
use App\Models\Company;
use App\Repositories\AnalyticsSnapshotRepository;
use Illuminate\Console\Command;

class RefreshAnalyticsSnapshotsCommand extends Command
{
    protected $signature = 'analytics:refresh {--days=* : Day windows to refresh (default: 5 7 14 30)}';

    protected $description = 'Recompute and store analytics snapshots for all companies (used by Analytics & reports).';

    public function handle(
        BuildAnalyticsReportAction $buildAnalyticsReportAction,
        AnalyticsSnapshotRepository $snapshotRepository
    ): int {
        $daySets = $this->option('days');
        $windows = is_array($daySets) && count($daySets) > 0
            ? array_map('intval', $daySets)
            : [5, 7, 14, 30];

        $count = 0;
        Company::query()->orderBy('id')->chunk(50, function ($companies) use ($buildAnalyticsReportAction, $snapshotRepository, $windows, &$count) {
            foreach ($companies as $company) {
                foreach ($windows as $days) {
                    $days = max(1, min(90, $days));
                    $payload = $buildAnalyticsReportAction->execute($company, $days, null, null);
                    $snapshotRepository->upsertSnapshot($company, $days, $payload);
                    $count++;
                }
            }
        });

        $this->info("Refreshed {$count} analytics snapshot(s).");

        return self::SUCCESS;
    }
}
