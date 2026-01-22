<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dataset_details', function (Blueprint $table) {
            $table->id();
            $table->string('unique_identifier', 255);
            $table->foreignId('dataset_id')->constrained('datasets')->onDelete('cascade');
            $table->jsonb('detail_info');
            $table->timestamps();

            $table->unique(['dataset_id', 'unique_identifier']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dataset_details');
    }
};
