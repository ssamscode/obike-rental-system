<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sepeda', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mitra_id')->constrained('users')->onDelete('cascade');
            $table->string('nama_sepeda');
            $table->enum('jenis', ['Gunung', 'Lipat', 'Balap', 'Listrik', 'Santai']);
            $table->text('spesifikasi')->nullable();
            $table->decimal('tarif_per_jam', 10, 2);
            $table->string('foto')->nullable();
            $table->enum('status', ['tersedia', 'disewa', 'perawatan'])->default('tersedia');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sepeda');
    }
};
