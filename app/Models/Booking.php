<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $table = 'booking';

    protected $fillable = [
        'kode_booking',
        'penyewa_id',
        'sepeda_id',
        'tanggal_sewa',
        'jam_mulai',
        'durasi_jam',
        'jam_selesai',
        'biaya_sewa',
        'service_fee',
        'total_bayar',
        'status',
    ];

    // Relasi: Booking dibuat oleh satu Penyewa (User)
    public function penyewa()
    {
        return $this->belongsTo(User::class, 'penyewa_id');
    }

    // Relasi: Booking memesan satu Sepeda
    public function sepeda()
    {
        return $this->belongsTo(Sepeda::class, 'sepeda_id');
    }

    // Relasi: Satu Booking memiliki satu data Pembayaran
    public function pembayaran()
    {
        return $this->hasOne(Pembayaran::class, 'booking_id');
    }
}
