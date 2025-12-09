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
        // Skip if companies table already exists (handled by newer migration)
        if (Schema::hasTable('companies')) {
            return;
        }

        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('gst_number')->nullable()->unique();
            $table->string('address');
            $table->string('city');
            $table->string('state');
            $table->string('country');
            $table->string('postal_code', 20);
            $table->string('phone');
            $table->string('email');
            $table->string('website')->nullable();

            // Only add foreign key if company_categories table exists
            if (Schema::hasTable('company_categories')) {
                $table->foreignId('company_category_id')->constrained()->cascadeOnDelete();
            } else {
                $table->unsignedBigInteger('company_category_id')->nullable();
            }

            $table->timestamps();
        });

        // Only add company_id to users if it doesn't exist
        if (!Schema::hasColumn('users', 'company_id')) {
            Schema::table('users', function (Blueprint $table) {
                $table->foreignId('company_id')->nullable()->constrained()->nullOnDelete();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['company_id']);
            $table->dropColumn('company_id');
        });

        Schema::dropIfExists('companies');
    }
};