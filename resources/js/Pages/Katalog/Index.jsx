import React, { useState } from "react";
import { Head, Link, router } from "@inertiajs/react";

export default function KatalogIndex({
    auth,
    sepedas = [],
    jenisList = [],
    filters = {},
}) {
    const [search, setSearch] = useState(filters.search || "");
    const [selectedJenis, setSelectedJenis] = useState(
        filters.jenis || "Semua",
    );
    const [hanyaTersedia, setHanyaTersedia] = useState(
        Boolean(filters.hanya_tersedia),
    );

    const applyFilters = (nextSearch, nextJenis, nextTersedia) => {
        router.get(
            "/katalog",
            {
                search: nextSearch || undefined,
                jenis: nextJenis !== "Semua" ? nextJenis : undefined,
                hanya_tersedia: nextTersedia ? 1 : undefined,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        applyFilters(search, selectedJenis, hanyaTersedia);
    };

    const handleJenisChange = (jenis) => {
        setSelectedJenis(jenis);
        applyFilters(search, jenis, hanyaTersedia);
    };

    const handleTersediaToggle = () => {
        const nextVal = !hanyaTersedia;
        setHanyaTersedia(nextVal);
        applyFilters(search, selectedJenis, nextVal);
    };

    const handleResetFilters = () => {
        setSearch("");
        setSelectedJenis("Semua");
        setHanyaTersedia(false);
        router.get("/katalog", {}, { preserveState: true, replace: true });
    };

    const formatRupiah = (angka) => {
        return new Intl.NumberFormat("id-ID", {
            minimumFractionDigits: 0,
        }).format(angka);
    };

    const handleSewaClick = (sepeda) => {
        if (!sepeda.is_available) return;

        if (!auth?.user) {
            router.visit("/login");
            return;
        }

        // Terhubung ke modul SB-05 (Booking Sepeda)
        router.visit(`/booking/create?sepeda_id=${sepeda.id}`);
    };

    return (
        <>
            <Head title="Katalog Armada Sepeda — O'BIKE" />

            <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
                {/* 1. Sticky Glass Navbar */}
                <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-outline">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
                        {/* Brand Logo */}
                        {/* Brand Logo */}
                        <Link
                            href="/"
                            aria-label="Kembali ke Beranda O'BIKE"
                            className="h-14 sm:h-16 w-44 sm:w-52 inline-flex items-center overflow-hidden shrink-0"
                        >
                            <img
                                src="/images/logo-obike.png"
                                alt="O'BIKE Logo"
                                className="w-full h-full object-contain object-left scale-[1.85] sm:scale-[2.0] origin-left mix-blend-multiply"
                            />
                        </Link>

                        {/* Center Navigation Links */}
                        <nav className="hidden md:flex items-center gap-gutter-xl text-body-md font-medium text-on-surface-muted">
                            <Link
                                href="/katalog"
                                className="text-primary font-semibold border-b-2 border-primary pb-1"
                            >
                                Katalog
                            </Link>
                            <a
                                href="#cara-kerja"
                                className="hover:text-on-surface transition-colors duration-state-change"
                            >
                                Cara Kerja
                            </a>
                            <a
                                href="#titik-parkir"
                                className="hover:text-on-surface transition-colors duration-state-change"
                            >
                                Titik Parkir
                            </a>
                            <a
                                href="#bantuan"
                                className="hover:text-on-surface transition-colors duration-state-change"
                            >
                                Bantuan
                            </a>
                        </nav>

                        {/* Auth Actions */}
                        <div className="flex items-center gap-3 shrink-0">
                            {auth?.user ? (
                                <Link
                                    href={`/${auth.user.role}/dashboard`}
                                    className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-primary hover:bg-sage-hover text-on-primary font-headline text-label-md sm:text-label-lg transition-colors shadow-sm"
                                >
                                    Dashboard ({auth.user.name})
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full border border-outline bg-surface-card font-headline text-label-md sm:text-label-lg text-on-surface hover:bg-surface-container transition-colors uppercase"
                                    >
                                        MASUK
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-primary hover:bg-sage-hover text-on-primary font-headline text-label-md sm:text-label-lg transition-colors uppercase shadow-sm"
                                    >
                                        DAFTAR
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-grow max-w-7xl mx-auto w-full px-page-margin py-12 md:py-section">
                    {/* 2. Editorial Hero & Search Section */}
                    <section className="max-w-3xl mx-auto text-center mb-12">
                        <p className="text-label-lg uppercase text-primary mb-3">
                            Armada Kampus &amp; Kota
                        </p>
                        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mb-5">
                            Pilih Sepeda Anda
                        </h1>
                        <p className="text-body-lg text-on-surface-muted max-w-2xl mx-auto mb-9">
                            Jelajahi armada sepeda pilihan dengan perawatan
                            berkala. Cek ketersediaan secara real-time dari
                            titik parkir terdekat dan mulai perjalanan Anda.
                        </p>

                        {/* Clean Integrated Search Bar */}
                        <form
                            onSubmit={handleSearchSubmit}
                            className="bg-surface-card p-2 rounded-xl border border-outline focus-within:border-sage focus-within:ring-1 focus-within:ring-sage shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm max-w-2xl mx-auto transition-colors"
                        >
                            <div className="flex items-center flex-1 min-h-[44px] px-3 py-1.5 gap-2.5">
                                <span
                                    className="material-symbols-outlined text-on-surface-muted text-xl shrink-0"
                                    aria-hidden="true"
                                >
                                    search
                                </span>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari nama sepeda, kode unit, atau lokasi parkir..."
                                    aria-label="Cari nama sepeda, kode unit, atau lokasi parkir"
                                    className="w-full text-body-md text-on-surface placeholder-on-surface-muted/70 bg-transparent border-none focus:ring-0 p-0"
                                />
                                {search && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearch("");
                                            applyFilters(
                                                "",
                                                selectedJenis,
                                                hanyaTersedia,
                                            );
                                        }}
                                        aria-label="Hapus kata kunci pencarian"
                                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-muted hover:text-on-surface hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
                                    >
                                        <span
                                            className="material-symbols-outlined text-[18px]"
                                            aria-hidden="true"
                                        >
                                            close
                                        </span>
                                    </button>
                                )}
                            </div>
                            <button
                                type="submit"
                                className="min-h-[44px] bg-primary hover:bg-sage-hover text-on-primary text-body-md font-medium px-6 py-2.5 rounded-lg transition-colors duration-state-change shrink-0 cursor-pointer"
                            >
                                Cari Unit
                            </button>
                        </form>
                    </section>

                    {/* 3. Quick Filter Chips & Status Count */}
                    <section className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-lg mb-gutter-xl border-b border-surface-divider">
                        <div className="flex flex-wrap items-center gap-gutter-sm">
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedJenis("Semua");
                                    setHanyaTersedia(false);
                                    applyFilters(search, "Semua", false);
                                }}
                                className={`px-4 py-2 rounded-full text-label-md transition duration-state-change cursor-pointer ${
                                    selectedJenis === "Semua" && !hanyaTersedia
                                        ? "bg-primary text-on-primary shadow-xs"
                                        : "bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-on-surface"
                                }`}
                            >
                                Semua Unit
                            </button>

                            <button
                                type="button"
                                onClick={handleTersediaToggle}
                                className={`px-4 py-2 rounded-full text-label-md transition duration-state-change cursor-pointer inline-flex items-center gap-1.5 ${
                                    hanyaTersedia
                                        ? "bg-primary text-on-primary shadow-xs"
                                        : "bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-on-surface"
                                }`}
                            >
                                <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        hanyaTersedia
                                            ? "bg-status-available-bg"
                                            : "bg-primary"
                                    }`}
                                />
                                Tersedia Sekarang
                            </button>

                            {jenisList
                                .filter((j) => j !== "Semua")
                                .map((jenis) => {
                                    const isActive = selectedJenis === jenis;
                                    return (
                                        <button
                                            key={jenis}
                                            type="button"
                                            onClick={() =>
                                                handleJenisChange(jenis)
                                            }
                                            className={`px-4 py-2 rounded-full text-label-md transition duration-state-change cursor-pointer ${
                                                isActive
                                                    ? "bg-primary text-on-primary shadow-xs"
                                                    : "bg-surface-card border border-outline text-on-surface-muted hover:border-primary hover:text-on-surface"
                                            }`}
                                        >
                                            {jenis}
                                        </button>
                                    );
                                })}
                        </div>

                        <div className="flex items-center gap-3">
                            <p className="text-label-md text-on-surface-muted">
                                Menampilkan{" "}
                                <span className="font-semibold text-on-surface">
                                    {sepedas.length} unit sepeda
                                </span>
                            </p>
                            {(search ||
                                selectedJenis !== "Semua" ||
                                hanyaTersedia) && (
                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="text-label-md font-semibold text-primary underline hover:text-sage-hover cursor-pointer"
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                    </section>

                    {/* 4. Dynamic 3-Column Bicycle Grid */}
                    {sepedas.length === 0 ? (
                        <div className="bg-surface-card rounded-xl border border-outline py-16 px-6 text-center">
                            <span className="material-symbols-outlined text-4xl text-on-surface-muted mb-3">
                                directions_bike
                            </span>
                            <h3 className="font-headline text-headline-md text-on-surface mb-2">
                                Unit sepeda tidak ditemukan
                            </h3>
                            <p className="text-body-md text-on-surface-muted max-w-md mx-auto mb-6">
                                Tidak ada armada yang cocok dengan filter atau
                                kata kunci pencarian saat ini.
                            </p>
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="px-5 py-2.5 rounded-lg bg-primary hover:bg-sage-hover text-on-primary text-body-md font-medium transition-colors duration-state-change cursor-pointer"
                            >
                                Tampilkan Semua Armada
                            </button>
                        </div>
                    ) : (
                        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
                            {sepedas.map((sepeda) => {
                                const tersedia = Boolean(sepeda.is_available);
                                const isDibooking =
                                    sepeda.status === "dibooking";

                                return (
                                    <article
                                        key={sepeda.id}
                                        className={`bg-surface-card rounded-xl border border-outline overflow-hidden flex flex-col justify-between transition-all duration-surface-enter ${
                                            tersedia
                                                ? "group hover:shadow-[0_12px_36px_rgb(84,99,76,0.12)]"
                                                : "opacity-90"
                                        }`}
                                    >
                                        <div>
                                            {/* Image Container */}
                                            <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
                                                <img
                                                    src={
                                                        sepeda.foto_url ||
                                                        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"
                                                    }
                                                    alt={sepeda.nama_sepeda}
                                                    className={`w-full h-full object-cover transition-transform duration-500 ${
                                                        tersedia
                                                            ? "group-hover:scale-105"
                                                            : "grayscale contrast-90"
                                                    }`}
                                                />

                                                {/* Top Left Category Pill */}
                                                <div className="absolute top-4 left-4">
                                                    <span className="bg-surface-card/95 backdrop-blur-sm text-on-surface text-label-md font-semibold px-3 py-1.5 rounded-full border border-outline shadow-xs">
                                                        {sepeda.jenis}
                                                    </span>
                                                </div>

                                                {/* Top Right Availability Status Badge */}
                                                <div className="absolute top-4 right-4">
                                                    {tersedia ? (
                                                        <span className="inline-flex items-center gap-1.5 bg-status-available-bg text-status-available-text text-label-md font-semibold px-3 py-1.5 rounded-full">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-status-available-text animate-pulse" />
                                                            Tersedia
                                                        </span>
                                                    ) : isDibooking ? (
                                                        <span className="inline-flex items-center gap-1.5 bg-status-pending-bg text-status-pending-text text-label-md font-semibold px-3 py-1.5 rounded-full">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-status-pending-text" />
                                                            Dibooking
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 bg-status-occupied-bg text-status-occupied-text text-label-md font-semibold px-3 py-1.5 rounded-full">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-status-occupied-text" />
                                                            Tidak Tersedia
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Card Details */}
                                            <div className="p-gutter-lg">
                                                <div className="flex items-start justify-between gap-gutter-sm mb-2">
                                                    <h2
                                                        className={`font-title text-title-md ${
                                                            tersedia
                                                                ? "text-on-surface-card"
                                                                : "text-on-surface-muted"
                                                        }`}
                                                    >
                                                        {sepeda.nama_sepeda}
                                                    </h2>
                                                    <span className="text-label-md text-on-surface-muted bg-surface px-2.5 py-1 rounded-sm border border-outline shrink-0">
                                                        #{sepeda.kode_unit}
                                                    </span>
                                                </div>

                                                {/* Specs & Location Summary */}
                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-body-sm text-on-surface-muted mt-3">
                                                    <span className="inline-flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-base text-primary">
                                                            location_on
                                                        </span>
                                                        {sepeda.lokasi_rental}
                                                    </span>
                                                </div>

                                                {sepeda.spesifikasi && (
                                                    <p className="mt-3 text-body-sm text-on-surface-muted line-clamp-2">
                                                        {sepeda.spesifikasi}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Pricing & Action Footer */}
                                        <div className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-surface-divider flex items-center justify-between gap-gutter-md">
                                            <div>
                                                <p className="text-label-md uppercase text-on-surface-muted">
                                                    Tarif Sewa
                                                </p>
                                                <p
                                                    className={`font-price text-price-md ${
                                                        tersedia
                                                            ? "text-on-surface"
                                                            : "text-on-surface-muted"
                                                    }`}
                                                >
                                                    Rp{" "}
                                                    {formatRupiah(
                                                        sepeda.tarif_per_jam,
                                                    )}
                                                    <span className="text-body-sm font-normal text-on-surface-muted">
                                                        {" "}
                                                        / jam
                                                    </span>
                                                </p>
                                            </div>

                                            {/* Tombol Sewa: Otomatis Nonaktif jika status != tersedia */}
                                            <button
                                                type="button"
                                                disabled={!tersedia}
                                                aria-disabled={!tersedia}
                                                onClick={() =>
                                                    handleSewaClick(sepeda)
                                                }
                                                className={
                                                    tersedia
                                                        ? "bg-primary hover:bg-sage-hover text-on-primary text-body-md font-medium px-5 py-2.5 rounded-lg transition-colors duration-state-change flex items-center gap-1.5 cursor-pointer"
                                                        : "bg-surface-container text-on-surface-container-muted text-body-md font-medium px-5 py-2.5 rounded-lg cursor-not-allowed select-none flex items-center gap-1.5"
                                                }
                                            >
                                                <span>
                                                    {tersedia
                                                        ? "Sewa Sekarang"
                                                        : isDibooking
                                                          ? "Sedang Disewa"
                                                          : "Tidak Tersedia"}
                                                </span>
                                                {tersedia && (
                                                    <span className="material-symbols-outlined text-base">
                                                        arrow_forward
                                                    </span>
                                                )}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </section>
                    )}
                </main>

                {/* 5. Editorial Footer */}
                <footer className="bg-surface-card border-t border-outline mt-section">
                    <div className="max-w-7xl mx-auto px-page-margin py-12 grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
                        <div className="md:col-span-2">
                            <div className="h-14 sm:h-16 w-44 sm:w-52 inline-flex items-center overflow-hidden mb-3">
                                <img
                                    src="/images/logo-obike.png"
                                    alt="O'BIKE Logo"
                                    className="w-full h-full object-contain object-left scale-[1.85] sm:scale-[2.0] origin-left mix-blend-multiply"
                                />
                            </div>
                            <p className="text-body-md text-on-surface-muted max-w-sm">
                                Sistem penyewaan sepeda modern untuk mobilitas
                                kampus dan perkotaan yang ramah lingkungan,
                                praktis, dan terintegrasi.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-label-lg uppercase text-on-surface mb-4">
                                Layanan
                            </h3>
                            <ul className="space-y-2.5 text-body-md text-on-surface-muted">
                                <li>
                                    <Link
                                        href="/katalog"
                                        className="hover:text-primary transition-colors duration-state-change"
                                    >
                                        Katalog Sepeda
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="#titik-parkir"
                                        className="hover:text-primary transition-colors duration-state-change"
                                    >
                                        Titik Lokasi Rental
                                    </a>
                                </li>
                                <li>
                                    <Link
                                        href="/register"
                                        className="hover:text-primary transition-colors duration-state-change"
                                    >
                                        Kemitraan Armada
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-label-lg uppercase text-on-surface mb-4">
                                Bantuan &amp; Kebijakan
                            </h3>
                            <ul className="space-y-2.5 text-body-md text-on-surface-muted">
                                <li>
                                    <a
                                        href="#cara-kerja"
                                        className="hover:text-primary transition-colors duration-state-change"
                                    >
                                        Panduan Penyewaan
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#bantuan"
                                        className="hover:text-primary transition-colors duration-state-change"
                                    >
                                        Syarat &amp; Ketentuan
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#bantuan"
                                        className="hover:text-primary transition-colors duration-state-change"
                                    >
                                        Hubungi Dukungan
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-surface-divider py-6 px-page-margin text-center text-label-md text-on-surface-muted">
                        &copy; 2026 O&apos;BIKE Rental System. Seluruh hak cipta
                        dilindungi.
                    </div>
                </footer>
            </div>
        </>
    );
}
