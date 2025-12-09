<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            // Drop the old columns only if they exist
            if (Schema::hasColumn('companies', 'city')) {
                $table->dropColumn('city');
            }
            if (Schema::hasColumn('companies', 'state')) {
                $table->dropColumn('state');
            }
            if (Schema::hasColumn('companies', 'country')) {
                $table->dropColumn('country');
            }

            // Add the new foreign key columns only if they don't exist and tables exist
            if (!Schema::hasColumn('companies', 'country_id') && Schema::hasTable('countries')) {
                $table->foreignId('country_id')->after('address')->constrained()->onDelete('restrict');
            } elseif (!Schema::hasColumn('companies', 'country_id')) {
                $table->unsignedBigInteger('country_id')->nullable()->after('address');
            }

            if (!Schema::hasColumn('companies', 'state_id') && Schema::hasTable('states')) {
                $table->foreignId('state_id')->after('country_id')->constrained()->onDelete('restrict');
            } elseif (!Schema::hasColumn('companies', 'state_id')) {
                $table->unsignedBigInteger('state_id')->nullable()->after('country_id');
            }

            if (!Schema::hasColumn('companies', 'city_id') && Schema::hasTable('cities')) {
                $table->foreignId('city_id')->after('state_id')->constrained()->onDelete('restrict');
            } elseif (!Schema::hasColumn('companies', 'city_id')) {
                $table->unsignedBigInteger('city_id')->nullable()->after('state_id');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            // Drop the foreign key columns
            $table->dropForeign(['country_id']);
            $table->dropForeign(['state_id']);
            $table->dropForeign(['city_id']);
            $table->dropColumn(['country_id', 'state_id', 'city_id']);

            // Add back the old columns
            $table->string('city')->after('address');
            $table->string('state')->after('city');
            $table->string('country')->after('state');
        });
    }
};