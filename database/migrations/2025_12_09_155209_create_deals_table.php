<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('deals', function (Blueprint $table) {
            $table->id();
            $table->string('truck_number');
            $table->foreignId('vessel_id')->constrained()->onDelete('cascade');
            $table->foreignId('creator_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('creator_company_id')->constrained('companies')->onDelete('cascade');
            $table->foreignId('buyer_id')->nullable()->constrained('users')->onDelete('set null');
            $table->foreignId('buyer_company_id')->nullable()->constrained('companies')->onDelete('set null');
            $table->foreignId('seller_id')->nullable()->constrained('users')->onDelete('set null');
            $table->foreignId('seller_company_id')->nullable()->constrained('companies')->onDelete('set null');
            $table->enum('sharing_status', ['shared', 'pending', 'cancelled'])->default('pending');
            $table->enum('confirmation_status', ['confirmed', 'pending', 'hold'])->default('pending');
            $table->string('lr_number')->nullable();
            $table->text('remarks')->nullable();
            $table->string('loading_number')->nullable();
            $table->foreignId('parent_deal_id')->nullable()->constrained('deals')->onDelete('set null');
            $table->timestamp('cancelled_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('truck_number');
            $table->index(['buyer_company_id', 'created_at']);
            $table->index(['seller_company_id', 'created_at']);
            $table->index(['creator_company_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('deals');
    }
};
