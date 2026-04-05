<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vessel;
use Illuminate\Database\Seeder;

/**
 * Optional local demo data so Stock / Deals flows have a vessel to attach.
 *
 * Run: php artisan db:seed --class=DemoLogisticsSeeder
 *
 * Requires at least one user with a company_id. Safe to run multiple times (idempotent vessel name).
 */
class DemoLogisticsSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local')) {
            $this->command?->warn('DemoLogisticsSeeder is intended for local use only. Skipping.');

            return;
        }

        $user = User::query()->whereNotNull('company_id')->first();
        if ($user === null) {
            $this->command?->warn('No user with company_id found. Create a user first, then re-run.');

            return;
        }

        $vessel = Vessel::query()->firstOrCreate(
            ['name' => 'Demo Vessel MV-1'],
            [
                'arrival_date' => now()->toDateString(),
                'port' => 'Demo Port',
                'unloading_location' => 'Demo Yard',
                'total_capacity' => 10000,
                'status' => 'arrived',
                'created_by' => $user->id,
            ]
        );

        $this->command?->info("Demo vessel: {$vessel->name} (id {$vessel->id}). Use this vessel when creating deals.");
    }
}
