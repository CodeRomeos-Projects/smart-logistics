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
        Schema::table('users', function (Blueprint $table) {
            $table->enum('user_type', ['end_user', 'trader', 'gpgo'])->default('end_user')->after('company_id');
            $table->timestamp('last_login_at')->nullable()->after('user_type');
            $table->unsignedInteger('login_count')->default(0)->after('last_login_at');
            $table->json('device_info')->nullable()->after('login_count');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['user_type', 'last_login_at', 'login_count', 'device_info']);
        });
    }
};
