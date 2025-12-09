<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('connections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('connected_company_id')->constrained('companies')->onDelete('cascade');
            $table->enum('connection_type', ['buyer', 'seller', 'both'])->default('both');
            $table->enum('status', ['active', 'blocked'])->default('active');
            $table->timestamps();

            $table->unique(['company_id', 'connected_company_id']);
            $table->index(['company_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('connections');
    }
};
