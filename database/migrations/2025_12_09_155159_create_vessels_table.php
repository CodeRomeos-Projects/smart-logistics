<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vessels', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->date('arrival_date')->nullable();
            $table->string('port')->nullable();
            $table->string('unloading_location')->nullable();
            $table->decimal('total_capacity', 10, 2)->nullable();
            $table->enum('status', ['pending', 'arrived', 'unloading', 'completed'])->default('pending');
            $table->foreignId('created_by')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamps();

            $table->index('name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vessels');
    }
};
