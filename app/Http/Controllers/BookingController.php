<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Models\Booking;
use App\Models\Sepeda;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function index(Request $request): Response
    {
        $bookings = Booking::with([
            'sepeda:id,kode_unit,nama_sepeda,jenis,tarif_per_jam,min_durasi_jam,max_durasi_jam,lokasi_rental,foto_url,status',
        ])
            ->where('penyewa_id', $request->user()->id)
            ->latest()
            ->get()
            ->map(fn (Booking $booking) => $this->formatBooking($booking));

        return Inertia::render('Booking/Index', [
            'bookings' => $bookings,
        ]);
    }

    public function create(Request $request, ?Sepeda $sepeda = null): Response
    {
        if (! $sepeda && $request->filled('sepeda_id')) {
            $sepeda = Sepeda::find($request->integer('sepeda_id'));
        }

        $sepedas = Sepeda::with('mitra:id,name,nama_rental,alamat_lokasi,no_hp,avatar_path')
            ->where('status', '!=', 'tidak_tersedia')
            ->orderByRaw("CASE WHEN status = 'tersedia' THEN 0 ELSE 1 END")
            ->orderBy('nama_sepeda')
            ->get();

        if (! $sepeda) {
            $sepeda = $sepedas->firstWhere('status', 'tersedia') ?? $sepedas->first();
        } else {
            $sepeda->loadMissing('mitra:id,name,nama_rental,alamat_lokasi,no_hp,avatar_path');
        }

        $activeSchedules = Booking::query()
            ->activeSchedule()
            ->where('waktu_selesai', '>', now())
            ->orderBy('waktu_mulai')
            ->get(['id', 'sepeda_id', 'waktu_mulai', 'waktu_selesai', 'status'])
            ->groupBy('sepeda_id')
            ->map(fn ($items) => $items->map(fn (Booking $item) => [
                'id' => $item->id,
                'waktu_mulai' => $item->waktu_mulai?->toIso8601String(),
                'waktu_selesai' => $item->waktu_selesai?->toIso8601String(),
                'label' => $item->waktu_mulai && $item->waktu_selesai
                    ? $item->waktu_mulai->format('d M Y, H:i') . ' - ' . $item->waktu_selesai->format('H:i')
                    : '-',
                'status' => $item->status,
            ])->values());

        return Inertia::render('Booking/Create', [
            'selectedSepeda' => $sepeda,
            'sepedas' => $sepedas,
            'activeSchedules' => $activeSchedules,
            'serviceFeeRate' => Booking::SERVICE_FEE_RATE,
        ]);
    }

    public function store(StoreBookingRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $waktuMulai = Carbon::parse($validated['waktu_mulai']);
        $waktuSelesai = Carbon::parse($validated['waktu_selesai']);

        // Hitung ulang durasi dan biaya secara eksklusif di backend (Source of Truth)
        $durasiJam = max(1, (int) ceil($waktuMulai->diffInMinutes($waktuSelesai) / 60));

        $booking = DB::transaction(function () use ($request, $validated, $waktuMulai, $waktuSelesai, $durasiJam): Booking {
            /** @var Sepeda $sepeda */
            $sepeda = Sepeda::whereKey($validated['sepeda_id'])
                ->lockForUpdate()
                ->firstOrFail();

            if ($sepeda->status === 'tidak_tersedia') {
                throw ValidationException::withMessages([
                    'sepeda_id' => 'Unit sepeda ini sedang tidak tersedia untuk disewa.',
                ]);
            }

            $minDurasi = max(1, (int) ($sepeda->min_durasi_jam ?? 1));
            $maxDurasi = max($minDurasi, (int) ($sepeda->max_durasi_jam ?? 72));

            if ($durasiJam < $minDurasi) {
                throw ValidationException::withMessages([
                    'durasi_jam' => "Durasi sewa minimal untuk unit ini adalah {$minDurasi} jam.",
                ]);
            }

            if ($durasiJam > $maxDurasi) {
                throw ValidationException::withMessages([
                    'durasi_jam' => "Durasi sewa maksimal untuk unit ini adalah {$maxDurasi} jam.",
                ]);
            }

            // Anti-Doublebooking: existing.waktu_mulai < new.waktu_selesai AND existing.waktu_selesai > new.waktu_mulai
            $conflictingBooking = Booking::query()
                ->where('sepeda_id', $sepeda->id)
                ->activeSchedule()
                ->where('waktu_mulai', '<', $waktuSelesai)
                ->where('waktu_selesai', '>', $waktuMulai)
                ->orderBy('waktu_mulai')
                ->first();

            if ($conflictingBooking) {
                $rangeText = $conflictingBooking->waktu_mulai && $conflictingBooking->waktu_selesai
                    ? $conflictingBooking->waktu_mulai->format('d M Y H:i') . ' - ' . $conflictingBooking->waktu_selesai->format('d M Y H:i')
                    : 'jadwal aktif lainnya';

                throw ValidationException::withMessages([
                    'waktu_mulai' => "Jadwal yang Anda pilih bentrok dengan pesanan aktif pada unit ini ({$rangeText}). Silakan pilih waktu atau unit lain.",
                ]);
            }

            $pricing = Booking::calculatePricing((int) $sepeda->tarif_per_jam, $durasiJam);

            $booking = Booking::create([
                'kode_booking' => $this->generateKodeBooking(),
                'penyewa_id' => $request->user()->id,
                'sepeda_id' => $sepeda->id,
                'tanggal_sewa' => $waktuMulai->toDateString(),
                'jam_mulai' => $waktuMulai->format('H:i:s'),
                'jam_selesai' => $waktuSelesai->format('H:i:s'),
                'waktu_mulai' => $waktuMulai,
                'waktu_selesai' => $waktuSelesai,
                'durasi_jam' => $durasiJam,
                'biaya_sewa' => $pricing['biaya_sewa'],
                'service_fee' => $pricing['service_fee'],
                'total_biaya' => $pricing['total_biaya'],
                'total_bayar' => $pricing['total_biaya'],
                'status' => Booking::STATUS_MENUNGGU_PEMBAYARAN,
                'catatan' => $validated['catatan'] ?? null,
            ]);

            if ($sepeda->status === 'tersedia') {
                $sepeda->update(['status' => 'dibooking']);
            }

            return $booking;
        });

        return redirect()
            ->route('booking.show', $booking)
            ->with('success', 'Pesanan berhasil dibuat! Silakan lanjutkan ke tahap pembayaran.');
    }

    public function show(Request $request, Booking $booking): Response
    {
        $booking->load([
            'sepeda.mitra:id,name,nama_rental,alamat_lokasi,no_hp,avatar_path',
            'penyewa:id,name,email,no_hp,avatar_path',
        ]);

        $user = $request->user();
        $isOwner = $booking->penyewa_id === $user->id;
        $isAdmin = $user->role === 'admin';
        $isBikeMitra = $user->role === 'mitra' && $booking->sepeda?->mitra_id === $user->id;

        if (! $isOwner && ! $isAdmin && ! $isBikeMitra) {
            abort(403, 'Anda tidak memiliki izin untuk melihat detail pesanan ini.');
        }

        return Inertia::render('Booking/Show', [
            'booking' => $this->formatBooking($booking),
        ]);
    }

    private function generateKodeBooking(): string
    {
        do {
            $kode = 'OBK-' . now()->format('Ymd') . '-' . strtoupper(Str::random(5));
        } while (Booking::where('kode_booking', $kode)->exists());

        return $kode;
    }

    /**
     * @return array<string, mixed>
     */
    private function formatBooking(Booking $booking): array
    {
        return [
            'id' => $booking->id,
            'kode_booking' => $booking->kode_booking,
            'status' => $booking->status,
            'tanggal_sewa' => $booking->tanggal_sewa?->format('Y-m-d'),
            'jam_mulai' => $booking->jam_mulai,
            'jam_selesai' => $booking->jam_selesai,
            'waktu_mulai' => $booking->waktu_mulai?->toIso8601String(),
            'waktu_selesai' => $booking->waktu_selesai?->toIso8601String(),
            'waktu_mulai_formatted' => $booking->waktu_mulai?->format('d M Y, H:i'),
            'waktu_selesai_formatted' => $booking->waktu_selesai?->format('d M Y, H:i'),
            'durasi_jam' => $booking->durasi_jam,
            'tarif_per_jam' => (int) ($booking->sepeda?->tarif_per_jam ?? 0),
            'biaya_sewa' => (int) $booking->biaya_sewa,
            'service_fee' => (int) $booking->service_fee,
            'service_fee_rate' => Booking::SERVICE_FEE_RATE,
            'total_biaya' => (int) ($booking->total_biaya ?: $booking->total_bayar),
            'total_bayar' => (int) $booking->total_bayar,
            'catatan' => $booking->catatan,
            'created_at_formatted' => $booking->created_at?->format('d M Y, H:i'),
            'sepeda' => $booking->sepeda ? [
                'id' => $booking->sepeda->id,
                'kode_unit' => $booking->sepeda->kode_unit,
                'nama_sepeda' => $booking->sepeda->nama_sepeda,
                'jenis' => $booking->sepeda->jenis,
                'tarif_per_jam' => (int) $booking->sepeda->tarif_per_jam,
                'min_durasi_jam' => (int) ($booking->sepeda->min_durasi_jam ?? 1),
                'max_durasi_jam' => (int) ($booking->sepeda->max_durasi_jam ?? 72),
                'lokasi_rental' => $booking->sepeda->lokasi_rental,
                'foto_url' => $booking->sepeda->foto_url,
                'status' => $booking->sepeda->status,
                'mitra' => $booking->sepeda->relationLoaded('mitra') && $booking->sepeda->mitra ? [
                    'name' => $booking->sepeda->mitra->name,
                    'nama_rental' => $booking->sepeda->mitra->nama_rental,
                    'alamat_lokasi' => $booking->sepeda->mitra->alamat_lokasi,
                    'no_hp' => $booking->sepeda->mitra->no_hp,
                    'avatar_url' => $booking->sepeda->mitra->avatar_url,
                ] : null,
            ] : null,
            'penyewa' => $booking->relationLoaded('penyewa') && $booking->penyewa ? [
                'name' => $booking->penyewa->name,
                'email' => $booking->penyewa->email,
                'no_hp' => $booking->penyewa->no_hp,
                'avatar_url' => $booking->penyewa->avatar_url,
            ] : null,
        ];
    }
}
