<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('security_policies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->onDelete('cascade');
            $table->boolean('mfa')->default(false);
            $table->boolean('remember_device')->default(false);
            $table->integer('trusted_device_duration_in_days')->nullable();
            $table->boolean('block_new_device')->default(false);
            $table->jsonb('password_policy');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('security_policies');
    }
};
