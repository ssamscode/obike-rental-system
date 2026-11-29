<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showRegister()
    {
        return Inertia::render('Auth/Register');
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'name'          => 'required|string|max:255',
            'email'         => 'required|email|unique:users,email',
            'no_hp'         => 'required|string|max:20',
            'role'          => 'required|in:penyewa,mitra',
            'nama_rental'   => 'required_if:role,mitra|nullable|string|max:255',
            'alamat_lokasi' => 'required_if:role,mitra|nullable|string',
            'password'      => 'required|string|min:8|confirmed',
        ], [
            'name.required'             => 'Nama lengkap wajib diisi.',
            'email.required'            => 'Alamat email wajib diisi.',
            'email.email'               => 'Format email tidak valid.',
            'email.unique'              => 'Email ini sudah terdaftar. Gunakan email lain.',
            'no_hp.required'            => 'Nomor HP wajib diisi.',
            'role.required'             => 'Silakan pilih peran akun.',
            'nama_rental.required_if'   => 'Nama usaha rental wajib diisi untuk Mitra.',
            'alamat_lokasi.required_if' => 'Alamat lokasi pengambilan wajib diisi untuk Mitra.',
            'password.required'         => 'Kata sandi wajib diisi.',
            'password.min'              => 'Kata sandi minimal 8 karakter.',
            'password.confirmed'        => 'Konfirmasi kata sandi tidak cocok.',
        ]);

        User::create([
            'name'          => $validated['name'],
            'email'         => $validated['email'],
            'no_hp'         => $validated['no_hp'],
            'role'          => $validated['role'],
            'nama_rental'   => $validated['role'] === 'mitra' ? $validated['nama_rental'] : null,
            'alamat_lokasi' => $validated['role'] === 'mitra' ? $validated['alamat_lokasi'] : null,
            'password'      => Hash::make($validated['password']),
        ]);

        return redirect()->route('register')->with('success', 'Registrasi berhasil! Akun Anda telah tersimpan di database.');
    }
}
