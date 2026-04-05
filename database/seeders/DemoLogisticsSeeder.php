<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;

/**
 * @deprecated Use {@see DemoEnvironmentSeeder} for the full demo dataset.
 *
 * Kept as a thin alias so existing docs/commands keep working:
 *   php artisan db:seed --class=DemoLogisticsSeeder
 */
class DemoLogisticsSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(DemoEnvironmentSeeder::class);
    }
}
