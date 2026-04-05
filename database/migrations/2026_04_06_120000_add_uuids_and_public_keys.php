<?php

declare(strict_types=1);

use App\Services\UuidBackfillService;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('users')) {
            Schema::table('users', function (Blueprint $table) {
                if (! Schema::hasColumn('users', 'uuid')) {
                    $table->uuid('uuid')->nullable()->unique()->after('id');
                }
                if (! Schema::hasColumn('users', 'public_key')) {
                    $table->string('public_key', 32)->nullable()->unique()->after('uuid');
                }
            });
        }

        if (Schema::hasTable('companies')) {
            Schema::table('companies', function (Blueprint $table) {
                if (! Schema::hasColumn('companies', 'uuid')) {
                    $table->uuid('uuid')->nullable()->unique()->after('id');
                }
                if (! Schema::hasColumn('companies', 'public_key')) {
                    $table->string('public_key', 32)->nullable()->unique()->after('uuid');
                }
            });
        }

        foreach ([
            'chats',
            'deals',
            'network_posts',
            'vessels',
            'payments',
            'messages',
            'company_members',
            'company_ownership_transfers',
        ] as $tableName) {
            if (Schema::hasTable($tableName) && ! Schema::hasColumn($tableName, 'uuid')) {
                Schema::table($tableName, function (Blueprint $table) {
                    $table->uuid('uuid')->nullable()->unique()->after('id');
                });
            }
        }

        UuidBackfillService::backfill();
    }

    public function down(): void
    {
        $dropCols = function (string $table, array $cols): void {
            if (! Schema::hasTable($table)) {
                return;
            }
            Schema::table($table, function (Blueprint $blueprint) use ($table, $cols) {
                foreach ($cols as $col) {
                    if (Schema::hasColumn($table, $col)) {
                        $blueprint->dropColumn($col);
                    }
                }
            });
        };

        $dropCols('users', ['uuid', 'public_key']);
        $dropCols('companies', ['uuid', 'public_key']);
        foreach (['chats', 'deals', 'network_posts', 'vessels', 'payments', 'messages', 'company_members', 'company_ownership_transfers'] as $t) {
            $dropCols($t, ['uuid']);
        }
    }
};
