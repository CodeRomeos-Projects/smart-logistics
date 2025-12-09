<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('deal_id')->constrained()->onDelete('cascade');
            $table->foreignId('buyer_company_id')->constrained('companies')->onDelete('cascade');
            $table->foreignId('seller_company_id')->constrained('companies')->onDelete('cascade');
            $table->decimal('amount', 15, 2);
            $table->enum('payment_status', ['pending', 'cleared', 'credit', 'partial'])->default('pending');
            $table->date('due_date')->nullable();
            $table->decimal('remaining_amount', 15, 2)->nullable();
            $table->date('payment_date')->nullable();
            $table->text('notes')->nullable();
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();

            $table->index(['buyer_company_id', 'payment_status']);
            $table->index(['seller_company_id', 'payment_status']);
            $table->index('due_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
