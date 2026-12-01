import React from "react";
import { useForm, usePage } from "@inertiajs/react";

export default function Mitra() {
    const { auth } = usePage().props;
    const { post, processing } = useForm();

    return (
        <div className="min-h-screen bg-surface text-on-surface font-body p-6 sm:p-10">
            <div className="max-w-4xl mx-auto bg-surface-card border border-outline rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <p className="font-headline text-label-md text-sage-deep uppercase">
                        AREA MITRA RENTAL
                    </p>
                    <h1 className="font-headline text-headline-md text-on-surface">
                        {auth?.user?.name} ({auth?.user?.role})
                    </h1>
                    <p className="font-body text-body-sm text-on-surface-muted">
                        {[auth?.user?.nama_rental, auth?.user?.email]
                            .filter(Boolean)
                            .join(" | ")}
                    </p>
                </div>
                <button
                    type="button"
                    disabled={processing}
                    onClick={() => post("/logout")}
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-sage-hover disabled:opacity-50 disabled:cursor-not-allowed font-headline text-label-lg uppercase cursor-pointer self-start sm:self-auto"
                >
                    {processing ? "KELUAR..." : "LOGOUT"}
                </button>
            </div>
        </div>
    );
}
