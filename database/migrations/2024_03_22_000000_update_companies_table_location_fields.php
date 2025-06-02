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
            // Drop the old columns
            $table->dropColumn(['city', 'state', 'country']);

            // Add the new foreign key columns
            $table->foreignId('country_id')->after('address')->constrained()->onDelete('restrict');
            $table->foreignId('state_id')->after('country_id')->constrained()->onDelete('restrict');
            $table->foreignId('city_id')->after('state_id')->constrained()->onDelete('restrict');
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