<?php

namespace App\Http\Controllers;

use App\Models\Sepeda;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KatalogController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Sepeda::with('mitra:id,name,nama_rental');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('nama_sepeda', 'like', "%{$search}%")
                    ->orWhere('kode_unit', 'like', "%{$search}%")
                    ->orWhere('lokasi_rental', 'like', "%{$search}%");
            });
        }

        if ($request->filled('jenis') && $request->input('jenis') !== 'Semua') {
            $query->where('jenis', $request->input('jenis'));
        }

        if ($request->boolean('hanya_tersedia')) {
            $query->where('status', 'tersedia');
        }

        // Urutkan unit yang 'tersedia' di bagian atas agar memudahkan penyewa
        $sepedas = $query
            ->orderByRaw("CASE WHEN status = 'tersedia' THEN 0 WHEN status = 'dibooking' THEN 1 ELSE 2 END")
            ->orderBy('nama_sepeda')
            ->get();

        $jenisList = ['Semua', 'City Bike', 'Mountain Bike (MTB)', 'Road Bike', 'Sepeda Listrik', 'Sepeda Lipat'];

        return Inertia::render('Katalog/Index', [
            'sepedas' => $sepedas,
            'jenisList' => $jenisList,
            'filters' => [
                'search' => $request->input('search', ''),
                'jenis' => $request->input('jenis', 'Semua'),
                'hanya_tersedia' => $request->boolean('hanya_tersedia'),
            ],
        ]);
    }
}
