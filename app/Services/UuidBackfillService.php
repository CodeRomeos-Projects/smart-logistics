<?php

declare(strict_types=1);

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

/**
 * Assigns UUIDs (and USR-/CMP- public_key) to rows that are missing them.
 * Safe to run multiple times. Used by the migration and `php artisan uuid:backfill`.
 */
final class UuidBackfillService
{
    /** @var list<string> */
    private const UUID_ONLY_TABLES = [
        'chats',
        'deals',
        'network_posts',
        'vessels',
        'payments',
        'messages',
        'company_members',
        'company_ownership_transfers',
    ];

    public static function backfill(): void
    {
        self::fillUsersAndCompanies();
        foreach (self::UUID_ONLY_TABLES as $table) {
            self::fillUuidOnlyTable($table);
        }
    }

    /**
     * @return array<string, int> table name => rows updated (0 in dry-run when using counts only)
     */
    public static function countRowsNeedingBackfill(): array
    {
        $counts = [];

        foreach (['users', 'companies'] as $table) {
            if (! Schema::hasTable($table) || ! Schema::hasColumn($table, 'uuid')) {
                continue;
            }
            $counts[$table] = (int) DB::table($table)
                ->where(function ($q) use ($table) {
                    $q->whereNull('uuid')->orWhere('uuid', '=', '');
                    if (Schema::hasColumn($table, 'public_key')) {
                        $q->orWhereNull('public_key')->orWhere('public_key', '=', '');
                    }
                })
                ->count();
        }

        foreach (self::UUID_ONLY_TABLES as $table) {
            if (! Schema::hasTable($table) || ! Schema::hasColumn($table, 'uuid')) {
                continue;
            }
            $counts[$table] = (int) DB::table($table)
                ->where(function ($q) {
                    $q->whereNull('uuid')->orWhere('uuid', '=', '');
                })
                ->count();
        }

        return $counts;
    }

    private static function fillUsersAndCompanies(): void
    {
        self::fillUserOrCompanyTable('users', 'USR');
        self::fillUserOrCompanyTable('companies', 'CMP');
    }

    private static function fillUserOrCompanyTable(string $table, string $prefix): void
    {
        if (! Schema::hasTable($table) || ! Schema::hasColumn($table, 'uuid')) {
            return;
        }

        $hasPublicKey = Schema::hasColumn($table, 'public_key');

        $query = DB::table($table)->where(function ($q) use ($hasPublicKey) {
            $q->whereNull('uuid')->orWhere('uuid', '=', '');
            if ($hasPublicKey) {
                $q->orWhereNull('public_key')->orWhere('public_key', '=', '');
            }
        });

        foreach ($query->get() as $row) {
            $updates = [];
            if ($row->uuid === null || $row->uuid === '') {
                $updates['uuid'] = (string) Str::uuid();
            }
            if ($hasPublicKey && ($row->public_key === null || $row->public_key === '')) {
                $updates['public_key'] = self::uniquePublicKey($table, $prefix);
            }
            if ($updates !== []) {
                DB::table($table)->where('id', $row->id)->update($updates);
            }
        }
    }

    private static function uniquePublicKey(string $table, string $prefix): string
    {
        do {
            $pk = $prefix.'-'.strtoupper(Str::random(8));
        } while (DB::table($table)->where('public_key', $pk)->exists());

        return $pk;
    }

    private static function fillUuidOnlyTable(string $table): void
    {
        if (! Schema::hasTable($table) || ! Schema::hasColumn($table, 'uuid')) {
            return;
        }

        $query = DB::table($table)->where(function ($q) {
            $q->whereNull('uuid')->orWhere('uuid', '=', '');
        });

        foreach ($query->get() as $row) {
            DB::table($table)->where('id', $row->id)->update(['uuid' => (string) Str::uuid()]);
        }
    }
}
