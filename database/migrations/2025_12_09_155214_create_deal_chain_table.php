<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('deal_chain', function (Blueprint $table) {
            $table->id();
            $table->foreignId('deal_id')->constrained()->onDelete('cascade');
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->unsignedInteger('position_in_chain');
            $table->foreignId('buyer_company_id')->nullable()->constrained('companies')->onDelete('set null');
            $table->foreignId('seller_company_id')->nullable()->constrained('companies')->onDelete('set null');
            $table->boolean('visible_to_buyer')->default(true);
            $table->boolean('visible_to_seller')->default(true);
            $table->timestamps();

            $table->unique(['deal_id', 'company_id']);
            $table->index(['deal_id', 'position_in_chain']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('deal_chain');
    }
};
