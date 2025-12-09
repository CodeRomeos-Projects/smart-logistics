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
		// Skip if companies table already exists
		if (Schema::hasTable('companies')) {
			// Just add missing columns if they don't exist
			Schema::table('companies', function (Blueprint $table) {
				if (!Schema::hasColumn('companies', 'created_by')) {
					$table->unsignedBigInteger('created_by')->nullable()->index()->after('id');
				}
				if (!Schema::hasColumn('companies', 'logo')) {
					$table->string('logo')->nullable()->default(null)->after('email');
				}
				if (!Schema::hasColumn('companies', 'gst')) {
					$table->string('gst')->nullable()->default(null)->index()->after('phone');
				}
				if (!Schema::hasColumn('companies', 'deleted_at')) {
					$table->softDeletes();
				}
			});
			return;
		}

		Schema::create('companies', function (Blueprint $table) {
			$table->id();
			$table->unsignedBigInteger('created_by')->nullable()->index();
			$table->string('name')->nullable()->default(null)->index();
			$table->string('email')->nullable()->default(null)->index();
			$table->string('logo')->nullable()->default(null);
			$table->string('website')->nullable()->default(null);
			$table->string('phone')->nullable()->default(null)->index();
			$table->string('gst')->nullable()->default(null)->index();

			$table->timestamps();
			$table->softDeletes();
		});
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::dropIfExists('companies');
	}
};
