<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_datasets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('dataset_id')->constrained('datasets')->onDelete('cascade');
            $table->string('access_level', 50)->default('read');
            $table->timestamp('assigned_at')->useCurrent();

            $table->unique(['user_id', 'dataset_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_datasets');
    }
};
