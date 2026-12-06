import React, { useState } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import UserAvatarMenu, { RoundAvatar } from "../../Components/UserAvatarMenu";

const PAYMENT_METHODS = [
    {
        id: "transfer_bank",
        title: "Transfer Bank",
        subtitle: "BCA, Mandiri, BRI, BNI",
        icon: "account_balance",
    },
    {
        id: "ewallet",
        title: "E-Wallet",
        subtitle: "GoPay, OVO, DANA, ShopeePay",
        icon: "account_balance_wallet",
    },
    {
        id: "qris",
        title: "Scan QR / QRIS",
        subtitle: "QRIS Nasional semua bank & e-wallet",
        icon: "qr_code_2",
    },
    {
        id: "cod",
        title: "COD / Bayar di Lokasi",
        subtitle: "Bayar langsung saat pengambilan unit",
        icon: "storefront",
    },
];

const formatRupiah = (amount) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(Number(amount || 0));

const getStatusBadgeClasses = (status) => {
    switch (status) {
        case "Menunggu Pembayaran":
        case "Menunggu Verifikasi":
            return "bg-status-pending-bg text-status-pending-text";
        case "Dikonfirmasi":
        case "Selesai":
            return "bg-status-available-bg text-status-available-text";
        case "Dibatalkan":
            return "bg-status-occupied-bg text-status-occupied-text";
        default:
            return "bg-surface-container text-on-surface-container";
    }
};

export default function BookingShow({ booking }) {
    const { auth, flash } = usePage().props;
    const [selectedMethod, setSelectedMethod] = useState("transfer_bank");

    const activeMethod =
        PAYMENT_METHODS.find((m) => m.id === selectedMethod) ||
        PAYMENT_METHODS[0];

    return (
        <>
            <Head title={`Detail Pesanan ${booking.kode_booking} | O'BIKE`} />

            <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
                <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
                        <Link
                            href="/"
                            aria-label="Beranda O'BIKE"
                            className="h-14 sm:h-16 w-40 sm:w-48 inline-flex items-center overflow-hidden shrink-0"
                        >
                            <img
                                src="/images/logo-obike.png"
                                alt="O'BIKE Logo"
                                width="2048"
                                height="2048"
                                className="w-full h-full object-contain object-left scale-[1.85] sm:scale-[2.0] origin-left mix-blend-multiply"
                            />
                        </Link>

                        <nav
                            aria-label="Navigasi detail pesanan"
                            className="flex items-center gap-4 sm:gap-6"
                        >
                            <Link
                                href="/katalog"
                                className="font-headline text-label-lg text-on-surface-muted hover:text-on-surface transition-colors"
                            >
                                Katalog
                            </Link>
                            <Link
                                href="/booking"
                                className="font-headline text-label-lg text-on-surface-muted hover:text-on-surface transition-colors"
                            >
                                Pesanan Saya
                            </Link>
                            <UserAvatarMenu user={auth?.user} />
                        </nav>
                    </div>
                </header>

                <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-6">
                    {flash?.success && (
                        <div
                            role="status"
                            className="px-4 py-3.5 rounded-xl bg-status-available-bg text-status-available-text border border-sage/30 text-body-md font-medium flex items-start gap-2.5"
                        >
                            <span
                                className="material-symbols-outlined text-[20px] shrink-0 mt-0.5"
                                aria-hidden="true"
                            >
                                check_circle
                            </span>
                            <span>{flash.success}</span>
                        </div>
                    )}

                    {/* Ringkasan Pesanan */}
                    <section className="bg-surface-card border border-outline rounded-xl p-6 sm:p-8 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-outline">
                            <div className="space-y-1">
                                <p className="text-label-md font-medium text-on-surface-muted">
                                    Kode Booking
                                </p>
                                <h1 className="font-display text-headline-md md:text-headline-lg font-semibold tracking-tight text-on-surface">
                                    {booking.kode_booking}
                                </h1>
                                <p className="text-body-sm text-on-surface-muted">
                                    Dibuat pada {booking.created_at_formatted}
                                </p>
                            </div>
                            <span
                                className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-label-md font-semibold self-start ${getStatusBadgeClasses(
                                    booking.status,
                                )}`}
                            >
                                {booking.status}
                            </span>
                        </div>

                        {booking.sepeda && (
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-6 border-b border-outline">
                                <div className="sm:col-span-4 aspect-[4/3] rounded-lg overflow-hidden bg-surface-container border border-outline">
                                    <img
                                        src={
                                            booking.sepeda.foto_url ||
                                            "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"
                                        }
                                        alt={booking.sepeda.nama_sepeda}
                                        width="800"
                                        height="600"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="sm:col-span-8 space-y-2">
                                    <p className="text-xs font-semibold text-primary">
                                        {booking.sepeda.jenis} &middot; #
                                        {booking.sepeda.kode_unit}
                                    </p>
                                    <h2 className="font-display text-headline-md font-semibold text-on-surface">
                                        {booking.sepeda.nama_sepeda}
                                    </h2>
                                    <p className="text-body-sm text-on-surface-muted flex items-center gap-1.5">
                                        <span
                                            className="material-symbols-outlined text-[18px] text-primary"
                                            aria-hidden="true"
                                        >
                                            location_on
                                        </span>
                                        {booking.sepeda.lokasi_rental}
                                    </p>
                                    {booking.sepeda.mitra?.nama_rental && (
                                        <div className="flex items-center gap-2 pt-1">
                                            <RoundAvatar
                                                src={
                                                    booking.sepeda.mitra
                                                        .avatar_url
                                                }
                                                name={
                                                    booking.sepeda.mitra
                                                        .nama_rental
                                                }
                                                sizeClass="w-7 h-7 text-[11px]"
                                            />
                                            <p className="text-body-sm text-on-surface-muted">
                                                Mitra:{" "}
                                                <span className="font-medium text-on-surface">
                                                    {
                                                        booking.sepeda.mitra
                                                            .nama_rental
                                                    }
                                                </span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-outline">
                            <div className="space-y-3">
                                <h3 className="font-title text-title-md text-on-surface">
                                    Jadwal Penyewaan
                                </h3>
                                <dl className="space-y-2 text-body-sm">
                                    <div className="flex justify-between gap-3">
                                        <dt className="text-on-surface-muted">
                                            Waktu Mulai
                                        </dt>
                                        <dd className="font-medium text-on-surface tabular-nums">
                                            {booking.waktu_mulai_formatted}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <dt className="text-on-surface-muted">
                                            Waktu Selesai
                                        </dt>
                                        <dd className="font-medium text-on-surface tabular-nums">
                                            {booking.waktu_selesai_formatted}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <dt className="text-on-surface-muted">
                                            Durasi Sewa
                                        </dt>
                                        <dd className="font-medium text-on-surface tabular-nums">
                                            {booking.durasi_jam} Jam
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="space-y-3">
                                <h3 className="font-title text-title-md text-on-surface">
                                    Rincian Biaya
                                </h3>
                                <dl className="space-y-2 text-body-sm">
                                    <div className="flex justify-between gap-3">
                                        <dt className="text-on-surface-muted">
                                            Tarif Sewa (
                                            {formatRupiah(
                                                booking.tarif_per_jam,
                                            )}{" "}
                                            &times; {booking.durasi_jam} jam)
                                        </dt>
                                        <dd className="font-medium text-on-surface tabular-nums">
                                            {formatRupiah(booking.biaya_sewa)}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <dt className="text-on-surface-muted">
                                            Biaya Layanan Aplikasi (
                                            {Math.round(
                                                Number(
                                                    booking.service_fee_rate ??
                                                        0.15,
                                                ) * 100,
                                            )}
                                            %)
                                        </dt>
                                        <dd className="font-medium text-on-surface tabular-nums">
                                            {formatRupiah(booking.service_fee)}
                                        </dd>
                                    </div>
                                    <div className="flex justify-between gap-3 pt-2 border-t border-outline text-body-md">
                                        <dt className="font-semibold text-on-surface">
                                            Total Pembayaran
                                        </dt>
                                        <dd className="font-bold text-primary tabular-nums">
                                            {formatRupiah(booking.total_biaya)}
                                        </dd>
                                    </div>
                                </dl>
                            </div>
                        </div>

                        {booking.catatan && (
                            <div className="rounded-lg bg-surface border border-outline p-4 space-y-1">
                                <p className="text-label-md font-medium text-on-surface">
                                    Catatan Pengambilan
                                </p>
                                <p className="text-body-sm text-on-surface-muted">
                                    {booking.catatan}
                                </p>
                            </div>
                        )}
                    </section>

                    {/* Pilih Metode Pembayaran */}
                    <section className="bg-surface-card border border-outline rounded-xl p-6 sm:p-8 space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="space-y-1">
                                <h2 className="font-display text-headline-md font-semibold tracking-tight text-on-surface">
                                    Pilih Metode Pembayaran
                                </h2>
                                <p className="text-body-sm text-on-surface-muted">
                                    Pratinjau kanal pembayaran yang akan
                                    tersedia untuk menyelesaikan tagihan{" "}
                                    <strong className="text-on-surface tabular-nums">
                                        {formatRupiah(booking.total_biaya)}
                                    </strong>
                                    .
                                </p>
                            </div>
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-status-pending-bg text-status-pending-text text-xs font-semibold self-start sm:self-center shrink-0">
                                Tahap Penyiapan
                            </span>
                        </div>

                        <div
                            role="radiogroup"
                            aria-label="Pilih metode pembayaran"
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                        >
                            {PAYMENT_METHODS.map((method) => {
                                const isSelected = selectedMethod === method.id;
                                return (
                                    <button
                                        key={method.id}
                                        type="button"
                                        role="radio"
                                        aria-checked={isSelected}
                                        onClick={() =>
                                            setSelectedMethod(method.id)
                                        }
                                        className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                                            isSelected
                                                ? "border-primary bg-surface-container/60 ring-1 ring-primary"
                                                : "border-outline bg-surface hover:border-sage"
                                        }`}
                                    >
                                        <span
                                            className={`w-10 h-10 rounded-lg inline-flex items-center justify-center shrink-0 ${
                                                isSelected
                                                    ? "bg-primary text-on-primary"
                                                    : "bg-surface-container text-sage-deep"
                                            }`}
                                            aria-hidden="true"
                                        >
                                            <span className="material-symbols-outlined text-[20px]">
                                                {method.icon}
                                            </span>
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block font-title text-body-md font-semibold text-on-surface">
                                                {method.title}
                                            </span>
                                            <span className="block text-xs text-on-surface-muted mt-0.5">
                                                {method.subtitle}
                                            </span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div
                            role="status"
                            className="rounded-xl bg-status-pending-bg/70 border border-status-pending-text/20 p-4 flex items-start gap-3"
                        >
                            <span
                                className="material-symbols-outlined text-[20px] text-status-pending-text shrink-0 mt-0.5"
                                aria-hidden="true"
                            >
                                info
                            </span>
                            <div className="space-y-1 text-body-sm text-status-pending-text">
                                <p className="font-semibold">
                                    Metode pembayaran ({activeMethod.title})
                                    sedang dalam tahap penyiapan / belum
                                    tersedia.
                                </p>
                                <p className="text-xs">
                                    Pesanan Anda tetap aman tersimpan dengan
                                    status <strong>Menunggu Pembayaran</strong>{" "}
                                    di Daftar Pesanan Saya.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            {/* TODO: Hubungkan ke modul SB-06 Pembayaran saat gateway/unggah bukti aktif */}
                            <button
                                type="button"
                                disabled
                                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-primary/55 text-on-primary font-headline text-label-lg cursor-not-allowed"
                            >
                                Bayar Sekarang (Belum Tersedia)
                            </button>
                            <Link
                                href="/booking"
                                className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-lg border border-outline bg-surface-card text-on-surface hover:bg-surface-container font-headline text-label-lg transition-colors"
                            >
                                Daftar Pesanan Saya
                            </Link>
                            <Link
                                href="/katalog"
                                className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-lg text-primary hover:underline font-headline text-label-lg"
                            >
                                Kembali ke Katalog
                            </Link>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}
