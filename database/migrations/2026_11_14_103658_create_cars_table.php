<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cars', function (Blueprint $table) {
            $table->id();

            $table->foreignId('dealer_id')
                ->nullable()
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('manufacturer_id')
                ->nullable()
                ->constrained()
                ->cascadeOnDelete();

            $table->string('model');
            $table->string('size');
            $table->string('color');
            $table->string('fuel');

            $table->timestamps();

            $table->index(['dealer_id', 'manufacturer_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cars');
    }
};
