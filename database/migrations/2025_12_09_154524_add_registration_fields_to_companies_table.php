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
			$table->enum('registration_type', ['new', 'existing'])->nullable()->after('created_by');
			$table->enum('verification_status', ['pending', 'verified', 'rejected'])->default('pending')->after('registration_type');
			$table->string('verification_document_path')->nullable()->after('verification_status');
			$table->unsignedBigInteger('admin_user_id')->nullable()->after('verification_document_path');
			$table->foreign('admin_user_id')->references('id')->on('users')->onDelete('set null');
		});
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::table('companies', function (Blueprint $table) {
			$table->dropForeign(['admin_user_id']);
			$table->dropColumn(['registration_type', 'verification_status', 'verification_document_path', 'admin_user_id']);
		});
	}
};
