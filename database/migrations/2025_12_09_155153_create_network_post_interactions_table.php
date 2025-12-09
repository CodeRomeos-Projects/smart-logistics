<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('network_post_interactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('post_id')->constrained('network_posts')->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('interaction_type', ['like', 'comment', 'share']);
            $table->text('comment_text')->nullable();
            $table->timestamps();

            $table->unique(['post_id', 'user_id', 'interaction_type'], 'unique_interaction');
            $table->index(['post_id', 'interaction_type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('network_post_interactions');
    }
};
