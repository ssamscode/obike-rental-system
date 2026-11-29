import React from "react";
import { Link, useForm, usePage } from "@inertiajs/react";

export default function Register() {
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        role: "penyewa",
        name: "",
        email: "",
        no_hp: "",
        password: "",
        password_confirmation: "",
        nama_rental: "",
        alamat_lokasi: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/register", {
            onSuccess: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
            {/* Minimal Top Header */}
            <header className="bg-surface border-b border-outline">
                <div className="max-w-6xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="font-headline text-headline-md text-on-surface uppercase tracking-widest"
                    >
                        O&apos;BIKE
                    </Link>

                    <nav
                        aria-label="Navigasi pendaftaran"
                        className="flex items-center gap-4 sm:gap-6"
                    >
                        <Link
                            href="/"
                            className="min-h-[44px] inline-flex items-center font-headline text-label-md sm:text-label-lg text-on-surface-muted hover:text-on-surface transition-colors uppercase"
                        >
                            KEMBALI KE BERANDA
                        </Link>
                        <Link
                            href="/login"
                            className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full border border-outline bg-surface-card font-headline text-label-md sm:text-label-lg text-on-surface hover:bg-surface-container transition-colors uppercase"
                        >
                            MASUK
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Main Centered Two-Column Editorial Card */}
            <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="w-full max-w-5xl bg-surface-card border border-outline rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Column (45% on desktop -> 5/12): Warm Sand Editorial Panel */}
                    <aside className="lg:col-span-5 bg-surface-container p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div className="space-y-4">
                            {/* Photo hidden/compacted cleanly on small screens */}
                            <div className="hidden sm:block aspect-[4/3] lg:aspect-[3/4] rounded-xl overflow-hidden border border-outline">
                                <img
                                    src="images/sepeda_register.jpg"
                                    alt="Sepeda kota bersandar di dinding krem hangat dengan cahaya pagi"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="space-y-2 pt-1">
                                <h1 className="font-headline text-headline-md text-on-surface-container uppercase">
                                    BERGABUNG BERSAMA O&apos;BIKE
                                </h1>
                                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                                    Nikmati akses mudah ke ratusan sepeda
                                    terawat dari mitra lokal terpercaya, atau
                                    kelola penyewaan armada Anda secara
                                    transparan dalam satu platform.
                                </p>
                            </div>
                        </div>

                        <div className="hidden lg:flex flex-col gap-2.5 pt-4 border-t border-outline">
                            <div className="flex items-center gap-2.5 text-on-surface-container">
                                <span
                                    className="material-symbols-outlined text-[18px] text-sage-deep"
                                    aria-hidden="true"
                                >
                                    check_circle
                                </span>
                                <span className="font-body text-body-sm">
                                    Verifikasi cepat dan tarif transparan per
                                    jam
                                </span>
                            </div>
                            <div className="flex items-center gap-2.5 text-on-surface-container">
                                <span
                                    className="material-symbols-outlined text-[18px] text-sage-deep"
                                    aria-hidden="true"
                                >
                                    check_circle
                                </span>
                                <span className="font-body text-body-sm">
                                    Dasbor khusus untuk mitra pemilik rental
                                </span>
                            </div>
                        </div>
                    </aside>

                    {/* Right Column (55% on desktop -> 7/12): Form Container */}
                    <section className="lg:col-span-7 bg-surface-card p-6 sm:p-8 lg:p-10 flex flex-col justify-start">
                        {/* Notifikasi Sukses Registrasi */}
                        {flash?.success && (
                            <div className="mb-6 px-4 py-3 rounded-xl bg-status-available-bg text-status-available-text border border-sage/30 text-body-md font-medium">
                                {flash.success}
                            </div>
                        )}

                        {/* Segmented Pill Switcher */}
                        <div className="mb-7">
                            <p className="font-body text-label-md text-on-surface-muted mb-2.5">
                                Daftar sebagai:
                            </p>
                            <div
                                role="tablist"
                                aria-label="Pilih jenis akun"
                                className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-2xl bg-surface-container border border-outline overflow-hidden"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={data.role === "penyewa"}
                                    onClick={() => setData("role", "penyewa")}
                                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change cursor-pointer ${
                                        data.role === "penyewa"
                                            ? "bg-primary text-on-primary"
                                            : "bg-transparent text-on-surface-container-muted hover:text-on-surface"
                                    }`}
                                >
                                    PENYEWA SEPEDA
                                </button>
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={data.role === "mitra"}
                                    onClick={() => setData("role", "mitra")}
                                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change cursor-pointer ${
                                        data.role === "mitra"
                                            ? "bg-primary text-on-primary"
                                            : "bg-transparent text-on-surface-container-muted hover:text-on-surface"
                                    }`}
                                >
                                    MITRA PEMILIK RENTAL
                                </button>
                            </div>
                        </div>

                        {/* Registration Form (noValidate agar validasi backend Laravel juga bisa diuji) */}
                        <form
                            onSubmit={handleSubmit}
                            noValidate
                            className="space-y-5"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Nama Lengkap */}
                                <label className="flex flex-col gap-1.5 sm:col-span-2">
                                    <span className="font-body text-label-md text-on-surface font-medium">
                                        Nama Lengkap
                                    </span>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        placeholder="Contoh: Nadia Kusuma"
                                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                    />
                                    {errors.name && (
                                        <span className="text-xs text-status-occupied-text font-medium">
                                            {errors.name}
                                        </span>
                                    )}
                                </label>

                                {/* Alamat Email */}
                                <label className="flex flex-col gap-1.5">
                                    <span className="font-body text-label-md text-on-surface font-medium">
                                        Alamat Email
                                    </span>
                                    <input
                                        type="email"
                                        inputMode="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        placeholder="nadia@email.com"
                                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                    />
                                    {errors.email && (
                                        <span className="text-xs text-status-occupied-text font-medium">
                                            {errors.email}
                                        </span>
                                    )}
                                </label>

                                {/* Nomor HP / WhatsApp */}
                                <label className="flex flex-col gap-1.5">
                                    <span className="font-body text-label-md text-on-surface font-medium">
                                        Nomor HP / WhatsApp
                                    </span>
                                    <input
                                        type="tel"
                                        inputMode="tel"
                                        value={data.no_hp}
                                        onChange={(e) =>
                                            setData("no_hp", e.target.value)
                                        }
                                        placeholder="0812-3456-7890"
                                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                    />
                                    {errors.no_hp && (
                                        <span className="text-xs text-status-occupied-text font-medium">
                                            {errors.no_hp}
                                        </span>
                                    )}
                                </label>

                                {/* Kata Sandi */}
                                <label className="flex flex-col gap-1.5">
                                    <span className="font-body text-label-md text-on-surface font-medium">
                                        Kata Sandi
                                    </span>
                                    <input
                                        type="password"
                                        autoComplete="new-password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        placeholder="Minimal 8 karakter"
                                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                    />
                                    {errors.password && (
                                        <span className="text-xs text-status-occupied-text font-medium">
                                            {errors.password}
                                        </span>
                                    )}
                                </label>

                                {/* Konfirmasi Kata Sandi */}
                                <label className="flex flex-col gap-1.5">
                                    <span className="font-body text-label-md text-on-surface font-medium">
                                        Konfirmasi Kata Sandi
                                    </span>
                                    <input
                                        type="password"
                                        autoComplete="new-password"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                "password_confirmation",
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Ulangi kata sandi"
                                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                    />
                                </label>
                            </div>

                            {/* Conditional Partner Fields (shown when MITRA PEMILIK RENTAL is selected) */}
                            {data.role === "mitra" && (
                                <div className="rounded-xl bg-surface-container/60 border border-outline p-4 sm:p-5 space-y-4">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="material-symbols-outlined text-[18px] text-sage-deep"
                                            aria-hidden="true"
                                        >
                                            storefront
                                        </span>
                                        <span className="font-headline text-label-lg text-on-surface uppercase">
                                            INFORMASI USAHA RENTAL
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <label className="flex flex-col gap-1.5">
                                            <span className="font-body text-label-md text-on-surface font-medium">
                                                Nama Usaha Rental
                                            </span>
                                            <input
                                                type="text"
                                                value={data.nama_rental}
                                                onChange={(e) =>
                                                    setData(
                                                        "nama_rental",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Contoh: Dago Bike Rental"
                                                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface-card text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                            />
                                            {errors.nama_rental && (
                                                <span className="text-xs text-status-occupied-text font-medium">
                                                    {errors.nama_rental}
                                                </span>
                                            )}
                                        </label>
                                        <label className="flex flex-col gap-1.5">
                                            <span className="font-body text-label-md text-on-surface font-medium">
                                                Alamat Lokasi Pengambilan
                                            </span>
                                            <input
                                                type="text"
                                                value={data.alamat_lokasi}
                                                onChange={(e) =>
                                                    setData(
                                                        "alamat_lokasi",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Jl. Ir. H. Juanda No. 48, Bandung"
                                                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-outline bg-surface-card text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-sage focus:ring-1 focus:ring-sage focus:outline-none"
                                            />
                                            {errors.alamat_lokasi && (
                                                <span className="text-xs text-status-occupied-text font-medium">
                                                    {errors.alamat_lokasi}
                                                </span>
                                            )}
                                        </label>
                                    </div>
                                </div>
                            )}

                            {/* Submit Button */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary hover:bg-sage-hover disabled:opacity-50 transition-colors duration-state-change ease-state-change uppercase tracking-wider cursor-pointer"
                                >
                                    <span className="font-headline text-label-lg">
                                        {processing
                                            ? "MEMPROSES..."
                                            : "DAFTAR SEKARANG"}
                                    </span>
                                </button>
                            </div>
                        </form>

                        {/* Bottom Link */}
                        <p className="mt-6 text-center font-body text-body-md text-on-surface-muted">
                            Sudah punya akun?{" "}
                            <Link
                                href="/login"
                                className="font-semibold text-sage-deep hover:underline"
                            >
                                Masuk di sini
                            </Link>
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
}
