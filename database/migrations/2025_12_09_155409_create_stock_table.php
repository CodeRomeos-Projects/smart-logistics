<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stock', function (Blueprint $table) {
            $table->id();
            $table->foreignId('vessel_id')->constrained()->onDelete('cascade');
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->decimal('total_quantity', 10, 2)->default(0);
            $table->decimal('sold_quantity', 10, 2)->default(0);
            $table->decimal('remaining_quantity', 10, 2)->default(0);
            $table->timestamps();

            $table->unique(['vessel_id', 'company_id']);
            $table->index(['company_id', 'vessel_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock');
    }
};
