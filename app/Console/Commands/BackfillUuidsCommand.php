<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Services\UuidBackfillService;
use Illuminate\Console\Command;

class BackfillUuidsCommand extends Command
{
    protected $signature = 'uuid:backfill
                            {--dry-run : Only show how many rows need UUIDs/public keys}';

    protected $description = 'Generate UUIDs and USR-/CMP- public keys for existing rows that are missing them';

    public function handle(): int
    {
        if ($this->option('dry-run')) {
            $counts = UuidBackfillService::countRowsNeedingBackfill();
            if ($counts === []) {
                $this->info('No tables with uuid columns found, or schema is not migrated yet.');

                return self::SUCCESS;
            }
            $this->info('Rows still missing uuid (and public_key where applicable):');
            $total = 0;
            foreach ($counts as $table => $n) {
                $this->line(sprintf('  %s: %d', $table, $n));
                $total += $n;
            }
            $this->newLine();
            $this->info("Total: {$total}");
            $this->comment('Run without --dry-run to apply.');

            return self::SUCCESS;
        }

        UuidBackfillService::backfill();
        $this->info('UUID backfill completed.');

        return self::SUCCESS;
    }
}
