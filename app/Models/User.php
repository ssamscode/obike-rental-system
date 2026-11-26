<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $table = 'users';

    protected $fillable = [
        'name',
        'email',
        'password',
        'no_hp',
        'role',
        'nama_rental',
        'alamat_lokasi',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // Relasi: Satu Mitra memiliki banyak Sepeda
    public function sepeda()
    {
        return $this->hasMany(Sepeda::class, 'mitra_id');
    }

    // Relasi: Satu Penyewa memiliki banyak Booking
    public function booking()
    {
        return $this->hasMany(Booking::class, 'penyewa_id');
    }
}
