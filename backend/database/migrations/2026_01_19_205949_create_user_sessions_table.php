<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('session_token')->unique();
            $table->string('device_identifier')->nullable();
            $table->string('device_name')->nullable();
            $table->string('ip_address', 45);
            $table->text('user_agent');
            $table->boolean('is_trusted')->default(false);
            $table->timestamp('trusted_at')->nullable();
            $table->timestamp('last_activity');
            $table->timestamp('expires_at');
            $table->boolean('requires_verification')->default(false);
            $table->string('verification_code')->nullable();
            $table->timestamp('verification_code_expires_at')->nullable();
            $table->integer('verification_attempts')->default(0);
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();

            // Índices para mejorar el rendimiento
            $table->index(['user_id', 'is_trusted']);
            $table->index(['session_token', 'expires_at']);
            $table->index(['device_identifier', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_sessions');
    }
};
