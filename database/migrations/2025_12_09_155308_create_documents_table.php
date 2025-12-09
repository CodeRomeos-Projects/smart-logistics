<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('deal_id')->nullable()->constrained()->onDelete('cascade');
            $table->foreignId('vessel_id')->nullable()->constrained()->onDelete('cascade');
            $table->enum('document_type', ['gatepass', 'purchase_bill', 'sale_bill', 'lpr']);
            $table->foreignId('uploaded_by')->constrained('users')->onDelete('cascade');
            $table->foreignId('uploaded_for_company_id')->nullable()->constrained('companies')->onDelete('set null');
            $table->string('file_path');
            $table->string('file_name');
            $table->unsignedBigInteger('file_size');
            $table->string('mime_type');
            $table->json('visible_to')->nullable(); // Array of company_ids
            $table->timestamps();

            $table->index(['deal_id', 'document_type']);
            $table->index(['vessel_id', 'document_type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('documents');
    }
};
