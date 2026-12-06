<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Sepeda extends Model
{
    use HasFactory;

    protected $table = 'sepedas';

    protected $fillable = [
        'mitra_id',
        'kode_unit',
        'nama_sepeda',
        'jenis',
        'spesifikasi',
        'tarif_per_jam',
        'min_durasi_jam',
        'max_durasi_jam',
        'lokasi_rental',
        'foto_url',
        'status',
    ];

    protected $appends = [
        'is_available',
        'status_label',
    ];

    protected function casts(): array
    {
        return [
            'tarif_per_jam' => 'integer',
            'min_durasi_jam' => 'integer',
            'max_durasi_jam' => 'integer',
        ];
    }

    public function mitra(): BelongsTo
    {
        return $this->belongsTo(User::class, 'mitra_id');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class, 'sepeda_id');
    }

    /**
     * Menentukan apakah unit sepeda bisa disewa saat ini.
     */
    public function getIsAvailableAttribute(): bool
    {
        return $this->status === 'tersedia';
    }

    /**
     * Label status yang mudah dibaca pengguna pada kartu katalog.
     */
    public function getStatusLabelAttribute(): string
    {
        return match ($this->status) {
            'tersedia' => 'Tersedia',
            'dibooking' => 'Sudah Dibooking',
            'tidak_tersedia' => 'Tidak Tersedia',
            default => 'Tidak Tersedia',
        };
    }
}
