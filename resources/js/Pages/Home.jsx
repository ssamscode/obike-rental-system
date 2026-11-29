import React, { useState } from "react";
import { Link } from "@inertiajs/react";

const CATEGORIES = [
    {
        label: "SEPEDA GUNUNG",
        image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80",
    },
    {
        label: "SEPEDA LIPAT",
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    },
    {
        label: "SEPEDA KOTA",
        image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80",
    },
    {
        label: "SEPEDA LISTRIK",
        image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
    },
];

const FEATURED_BIKES = [
    {
        name: "Polygon Monarch 5",
        partner: "VeloHub Sudirman",
        price: "Rp 15.000",
        status: "TERSEDIA",
        image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80",
    },
    {
        name: "FoldLite Urban 16",
        partner: "Dago Bike Rental",
        price: "Rp 12.000",
        status: "TERSEDIA",
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80",
    },
    {
        name: "Classic Cruiser Olive",
        partner: "Bengkalis Ride",
        price: "Rp 10.000",
        status: "TERSEDIA",
        image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80",
    },
    {
        name: "E-Glide Commuter X",
        partner: "VeloHub Sudirman",
        price: "Rp 22.000",
        status: "DISEWA",
        image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80",
    },
];

const TRUST_ITEMS = [
    {
        icon: "build",
        title: "UNIT TERAWAT",
        desc: "Pengecekan rem, ban, dan rantai rutin sebelum disewakan.",
    },
    {
        icon: "verified_user",
        title: "MITRA TERVERIFIKASI",
        desc: "Bekerja sama dengan pemilik rental lokal resmi.",
    },
    {
        icon: "payments",
        title: "HARGA TRANSPARAN",
        desc: "Tarif per jam jelas tanpa biaya tersembunyi.",
    },
    {
        icon: "bolt",
        title: "BOOKING INSTAN",
        desc: "Pesan unit dan unggah bukti pembayaran langsung online.",
    },
];

export default function Home() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
            {/* Top Navbar */}
            <header className="sticky top-0 z-40 bg-surface border-b border-outline">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
                    <Link
                        href="/"
                        aria-label="Beranda O'BIKE"
                        className="h-14 sm:h-16 w-44 sm:w-52 inline-flex items-center overflow-hidden shrink-0"
                    >
                        <img
                            src="/images/logo-obike.jpg"
                            alt="O'BIKE Logo"
                            className="w-full h-full object-contain object-left scale-[1.85] sm:scale-[2.0] origin-left mix-blend-multiply"
                        />
                    </Link>

                    {/* Desktop Centered Links */}
                    <nav
                        aria-label="Navigasi utama"
                        className="hidden md:flex items-center gap-8"
                    >
                        <a
                            href="#beranda"
                            className="font-headline text-label-lg text-on-surface border-b-2 border-sage pb-1 uppercase"
                        >
                            BERANDA
                        </a>
                        <a
                            href="#katalog"
                            className="font-headline text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-state-change uppercase"
                        >
                            KATALOG SEPEDA
                        </a>
                        <a
                            href="#cara-sewa"
                            className="font-headline text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-state-change uppercase"
                        >
                            CARA SEWA
                        </a>
                        <Link
                            href="/register"
                            className="font-headline text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-state-change uppercase"
                        >
                            JADI MITRA
                        </Link>
                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <Link
                            href="/login"
                            aria-label="Masuk ke akun"
                            className="inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change"
                        >
                            <span
                                className="material-symbols-outlined text-[22px]"
                                aria-hidden="true"
                            >
                                person
                            </span>
                        </Link>

                        <Link
                            href="/register"
                            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-sage-hover transition-colors duration-state-change uppercase tracking-wider"
                        >
                            <span className="font-headline text-label-lg">
                                MASUK / DAFTAR
                            </span>
                        </Link>

                        {/* Mobile Hamburger */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            aria-label="Buka menu navigasi"
                            aria-expanded={mobileMenuOpen}
                            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                        >
                            <span
                                className="material-symbols-outlined text-[24px]"
                                aria-hidden="true"
                            >
                                {mobileMenuOpen ? "close" : "menu"}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Drawer */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-surface border-t border-outline px-4 sm:px-6 py-5">
                        <nav
                            aria-label="Navigasi mobile"
                            className="flex flex-col gap-1"
                        >
                            <a
                                href="#beranda"
                                onClick={() => setMobileMenuOpen(false)}
                                className="min-h-[44px] flex items-center font-headline text-label-lg text-on-surface uppercase"
                            >
                                BERANDA
                            </a>
                            <a
                                href="#katalog"
                                onClick={() => setMobileMenuOpen(false)}
                                className="min-h-[44px] flex items-center font-headline text-label-lg text-on-surface-muted uppercase"
                            >
                                KATALOG SEPEDA
                            </a>
                            <a
                                href="#cara-sewa"
                                onClick={() => setMobileMenuOpen(false)}
                                className="min-h-[44px] flex items-center font-headline text-label-lg text-on-surface-muted uppercase"
                            >
                                CARA SEWA
                            </a>
                            <Link
                                href="/register"
                                onClick={() => setMobileMenuOpen(false)}
                                className="min-h-[44px] flex items-center font-headline text-label-lg text-on-surface-muted uppercase"
                            >
                                JADI MITRA
                            </Link>
                            <div className="pt-3 mt-2 border-t border-outline flex flex-col gap-2">
                                <Link
                                    href="/register"
                                    className="w-full inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-sage-hover transition-colors duration-state-change uppercase tracking-wider"
                                >
                                    <span className="font-headline text-label-lg">
                                        DAFTAR AKUN
                                    </span>
                                </Link>
                                <Link
                                    href="/login"
                                    className="w-full inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-outline bg-surface-card text-on-surface hover:bg-surface-container transition-colors duration-state-change uppercase tracking-wider"
                                >
                                    <span className="font-headline text-label-lg">
                                        MASUK
                                    </span>
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section
                    id="beranda"
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-10 lg:pb-16"
                >
                    <div className="rounded-xl overflow-hidden bg-surface-container border border-outline">
                        <div className="relative flex flex-col md:block">
                            <div className="relative w-full h-60 sm:h-80 md:h-[480px] lg:h-[520px]">
                                <img
                                    src="https://lh3.googleusercontent.com/aida/ALJJyrC_0rK1N0Bv1i2c5kWvm2q3Dn8kLcyDo2jQUVLxlounP6oJzlsGs-_p6w5wvaZ09980e0C9Fr_j2Cm--zI2zzEsNB9EzkEvLy9w52gQiw239yMOvB4s39CoZ-By0UOSxkHyFvhu-tg8vO7B9h86BySI28appQlEs7Q3u2VBBUALibmWbGbvMThAD9y1qfg06FqoPnQkO31UFQSxbuWj-cK6xEsRtAsyXekVxCqLSKkD2oTHY3XzgA-9I0E"
                                    alt="Sepeda gravel terparkir di jalan pesisir saat matahari terbenam dengan helm di bangku kayu"
                                    className="w-full h-full object-cover object-center"
                                />
                                <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/65 to-transparent pointer-events-none" />
                            </div>

                            <div className="p-6 sm:p-8 bg-surface-container md:bg-transparent md:absolute md:inset-y-0 md:left-0 md:flex md:flex-col md:justify-center md:max-w-xl md:p-12 lg:p-16">
                                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
                                    TEMUKAN SEPEDA TERBAIK UNTUK PERJALANANMU.
                                </h1>
                                <p className="font-body text-body-md md:text-body-lg text-on-surface-container-muted md:text-on-surface mt-4 max-w-md text-pretty">
                                    Sewa sepeda berkualitas dari mitra lokal
                                    terpercaya secara mudah dan transparan.
                                </p>
                                <div className="mt-6">
                                    <a
                                        href="#armada"
                                        className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-full bg-primary text-on-primary hover:bg-sage-hover transition-colors duration-state-change uppercase tracking-wider"
                                    >
                                        <span className="font-headline text-label-lg">
                                            JELAJAHI SEPEDA
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Category Focus Grid */}
                <section
                    id="katalog"
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-14"
                >
                    <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface uppercase text-center mb-8 lg:mb-10">
                        PILIH KATEGORI SEPEDA
                    </h2>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
                        {CATEGORIES.map((cat) => (
                            <a
                                key={cat.label}
                                href="#armada"
                                className="group flex flex-col h-full bg-surface-container rounded-xl p-4 border border-outline/60 transition-transform duration-state-change hover:-translate-y-0.5"
                            >
                                <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-surface-card">
                                    <img
                                        src={cat.image}
                                        alt={cat.label}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                                    />
                                </div>
                                <span className="font-headline text-label-md sm:text-label-lg text-on-surface-container uppercase text-center mt-auto">
                                    {cat.label}
                                </span>
                            </a>
                        ))}
                    </div>
                </section>

                {/* Featured Bikes Grid */}
                <section
                    id="armada"
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-14"
                >
                    <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface uppercase text-center mb-8 lg:mb-10">
                        ARMADA TERPOPULER
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                        {FEATURED_BIKES.map((bike) => {
                            const isAvailable = bike.status === "TERSEDIA";
                            return (
                                <article
                                    key={bike.name}
                                    className="flex flex-col bg-surface-card border border-outline rounded-xl overflow-hidden"
                                >
                                    <div className="relative aspect-[4/3] bg-surface-container">
                                        <img
                                            src={bike.image}
                                            alt={bike.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <span
                                            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                                                isAvailable
                                                    ? "bg-status-available-bg text-status-available-text"
                                                    : "bg-status-occupied-bg text-status-occupied-text"
                                            }`}
                                        >
                                            {bike.status}
                                        </span>
                                    </div>

                                    <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                                        <div>
                                            <h3 className="font-title text-title-md text-on-surface-card">
                                                {bike.name}
                                            </h3>
                                            <p className="text-body-sm text-on-surface-muted mt-0.5">
                                                {bike.partner}
                                            </p>
                                            <p className="font-price text-price-md text-on-surface mt-2 tabular-nums">
                                                {bike.price}{" "}
                                                <span className="font-normal text-body-sm text-on-surface-muted">
                                                    / jam
                                                </span>
                                            </p>
                                        </div>

                                        <Link
                                            href="/register"
                                            className={`w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full font-headline text-label-md uppercase tracking-wider transition-colors ${
                                                isAvailable
                                                    ? "bg-primary text-on-primary hover:bg-sage-hover"
                                                    : "bg-surface-container text-on-surface-muted pointer-events-none"
                                            }`}
                                        >
                                            {isAvailable
                                                ? "SEWA SEKARANG"
                                                : "SEDANG DISEWA"}
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* Trust Strip */}
                <section
                    id="cara-sewa"
                    className="bg-surface-divider border-y border-outline py-12"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {TRUST_ITEMS.map((item) => (
                            <div
                                key={item.title}
                                className="flex flex-col items-start gap-2"
                            >
                                <span
                                    className="material-symbols-outlined text-[28px] text-sage-deep"
                                    aria-hidden="true"
                                >
                                    {item.icon}
                                </span>
                                <h3 className="font-headline text-label-lg text-on-surface uppercase">
                                    {item.title}
                                </h3>
                                <p className="text-body-sm text-on-surface-muted">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-surface-container border-t border-outline py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                        <p className="font-headline text-headline-md text-on-surface-container uppercase tracking-widest">
                            O&apos;BIKE
                        </p>
                        <p className="text-body-sm text-on-surface-container-muted mt-1">
                            Platform rental sepeda terintegrasi untuk penyewa
                            dan mitra lokal.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-6 text-body-sm font-medium text-on-surface-container-muted">
                        <a href="#beranda" className="hover:text-on-surface">
                            Beranda
                        </a>
                        <a href="#katalog" className="hover:text-on-surface">
                            Kategori
                        </a>
                        <Link
                            href="/register"
                            className="hover:text-on-surface"
                        >
                            Daftar Akun
                        </Link>
                        <Link href="/login" className="hover:text-on-surface">
                            Masuk
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
