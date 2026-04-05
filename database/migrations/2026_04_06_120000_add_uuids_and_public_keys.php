<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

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

        $this->backfill();
    }

    private function backfill(): void
    {
        $fillUsersCompanies = function (string $table, string $prefix): void {
            if (! Schema::hasTable($table) || ! Schema::hasColumn($table, 'uuid')) {
                return;
            }
            $q = DB::table($table)->where(function ($q) {
                $q->whereNull('uuid')->orWhere('uuid', '=', '');
            });
            foreach ($q->get() as $row) {
                $uuid = (string) Str::uuid();
                $pk = null;
                do {
                    $pk = $prefix.'-'.strtoupper(Str::random(8));
                } while (DB::table($table)->where('public_key', $pk)->exists());
                DB::table($table)->where('id', $row->id)->update([
                    'uuid' => $uuid,
                    'public_key' => $pk,
                ]);
            }
        };

        $fillUuidOnly = function (string $table): void {
            if (! Schema::hasTable($table) || ! Schema::hasColumn($table, 'uuid')) {
                return;
            }
            $q = DB::table($table)->where(function ($q) {
                $q->whereNull('uuid')->orWhere('uuid', '=', '');
            });
            foreach ($q->get() as $row) {
                DB::table($table)->where('id', $row->id)->update(['uuid' => (string) Str::uuid()]);
            }
        };

        $fillUsersCompanies('users', 'USR');
        $fillUsersCompanies('companies', 'CMP');
        foreach (['chats', 'deals', 'network_posts', 'vessels', 'payments', 'messages', 'company_members', 'company_ownership_transfers'] as $t) {
            $fillUuidOnly($t);
        }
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
