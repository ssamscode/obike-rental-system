<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use Inertia\Inertia;
use App\Http\Controllers\KatalogController;


Route::get('/', fn() => Inertia::render('Home'));
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register'])->name('register.process');

// Rute Guest (belum login)
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'create'])->name('login');
    Route::post('/login', [AuthController::class, 'store'])->name('login.store');
});

// Rute Terautentikasi (wajib login)
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'destroy'])->name('logout');

    Route::get('/dashboard', [AuthController::class, 'redirectDashboard'])->name('dashboard');

    Route::middleware('role:penyewa')->group(function () {
        Route::get('/penyewa/dashboard', function () {
            return Inertia::render('Dashboard/Penyewa');
        })->name('penyewa.dashboard');
    });

    Route::middleware('role:mitra')->group(function () {
        Route::get('/mitra/dashboard', function () {
            return Inertia::render('Dashboard/Mitra');
        })->name('mitra.dashboard');
    });

    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/dashboard', function () {
            return Inertia::render('Dashboard/Admin');
        })->name('admin.dashboard');
    });
    Route::get('/katalog', [KatalogController::class, 'index'])->name('katalog.index');
});
