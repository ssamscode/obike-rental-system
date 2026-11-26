<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sepeda extends Model
{
    use HasFactory;

    protected $table = 'sepeda';

    protected $fillable = [
        'mitra_id',
        'nama_sepeda',
        'jenis',
        'spesifikasi',
        'tarif_per_jam',
        'foto',
        'status',
    ];

    // Relasi: Sepeda dimiliki oleh satu Mitra (User)
    public function mitra()
    {
        return $this->belongsTo(User::class, 'mitra_id');
    }

    // Relasi: Satu Sepeda bisa memiliki banyak riwayat Booking
    public function booking()
    {
        return $this->hasMany(Booking::class, 'sepeda_id');
    }
}
