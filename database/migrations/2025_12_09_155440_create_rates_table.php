<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rates', function (Blueprint $table) {
            $table->id();
            $table->foreignId('deal_id')->constrained()->onDelete('cascade');
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->enum('rate_type', ['purchase', 'sale']);
            $table->decimal('rate_per_mt', 10, 2);
            $table->decimal('quantity_mt', 10, 2)->nullable();
            $table->decimal('total_amount', 15, 2)->nullable();
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();

            $table->unique(['deal_id', 'company_id', 'rate_type']);
            $table->index(['deal_id', 'rate_type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rates');
    }
};
