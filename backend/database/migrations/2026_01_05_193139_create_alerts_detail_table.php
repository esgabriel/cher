<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('alerts_detail', function (Blueprint $table) {
            $table->id();
            $table->foreignId('rule_id')->constrained('rule_system_alerts')->onDelete('cascade');
            $table->string('severity', 50);
            $table->string('status', 50)->default('open');
            $table->text('message');
            $table->jsonb('metadata')->nullable();
            $table->foreignId('assigned_to')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamp('triggered_at')->useCurrent();
            $table->timestamp('resolved_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alerts_detail');
    }
};
