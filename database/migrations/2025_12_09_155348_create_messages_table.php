<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chat_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('message_type', ['text', 'image', 'document', 'system']);
            $table->text('content')->nullable();
            $table->string('media_path')->nullable();
            $table->foreignId('deal_reference_id')->nullable()->constrained('deals')->onDelete('set null');
            $table->boolean('is_pinned')->default(false);
            $table->timestamp('pinned_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['chat_id', 'created_at']);
            $table->index(['chat_id', 'is_pinned']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
