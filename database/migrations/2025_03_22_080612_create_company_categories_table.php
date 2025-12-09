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
		// Skip if table already exists
		if (Schema::hasTable('company_categories')) {
			return;
		}

		Schema::create('company_categories', function (Blueprint $table) {
			$table->id();
			$table->string('name')->nullable()->default(null)->index();
			$table->string('description')->nullable()->default(null);
			$table->timestamps();
			$table->softDeletes();
		});
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::dropIfExists('company_categories');
	}
};
