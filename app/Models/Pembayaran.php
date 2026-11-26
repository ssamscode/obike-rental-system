<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pembayaran extends Model
{
    use HasFactory;

    protected $table = 'pembayaran';

    protected $fillable = [
        'booking_id',
        'metode_pembayaran',
        'bukti_transfer',
        'nominal',
        'status_verifikasi',
        'waktu_upload',
    ];

    // Relasi: Pembayaran milik satu transaksi Booking
    public function booking()
    {
        return $this->belongsTo(Booking::class, 'booking_id');
    }
}
