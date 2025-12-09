<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stock_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('vessel_id')->constrained()->onDelete('cascade');
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('party_company_id')->constrained('companies')->onDelete('cascade');
            $table->enum('transaction_type', ['purchase', 'sale']);
            $table->decimal('quantity', 10, 2);
            $table->decimal('rate_per_mt', 10, 2)->nullable();
            $table->decimal('total_amount', 15, 2)->nullable();
            $table->date('date');
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();

            $table->index(['vessel_id', 'company_id', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_transactions');
    }
};
