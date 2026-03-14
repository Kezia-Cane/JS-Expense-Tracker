"use client";

import BottomNav from "@/components/BottomNav";
import TopHeader from "@/components/TopHeader";
import Link from "next/link";

export default function AddExpensePage() {
    return (
        <>
            <TopHeader title="Add Expense" showBack />

            <div className="flex-1 px-6 py-6 page-transition">
                {/* Section Header */}
                <div className="mb-6">
                    <p className="text-navy text-xs font-bold uppercase tracking-wider mb-1">
                        Choose Method
                    </p>
                    <p className="text-slate-500 text-sm">
                        How would you like to record this expense?
                    </p>
                </div>

                {/* Scan Physical Receipt Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="size-14 rounded-xl bg-lime-20 flex items-center justify-center text-navy">
                            <span className="material-symbols-outlined text-3xl">
                                photo_camera
                            </span>
                        </div>
                        <div>
                            <h3 className="text-navy font-bold text-lg font-[family-name:var(--font-display)]">
                                Scan Physical Receipt
                            </h3>
                            <p className="text-slate-400 text-sm">
                                AI-assisted data extraction
                            </p>
                        </div>
                    </div>

                    {/* Receipt Preview Area */}
                    <div className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 h-36 flex items-center justify-center relative overflow-hidden mb-0">
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-4 left-6 w-32 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute top-9 left-6 w-24 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute top-14 left-6 w-28 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute top-14 right-6 w-12 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute top-19 left-6 w-20 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute top-19 right-6 w-16 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute top-24 left-6 w-32 h-2 bg-slate-300 rounded"></div>
                        </div>
                        <Link
                            href="/scan"
                            className="bg-white/90 backdrop-blur-sm text-navy font-semibold text-sm px-6 py-2.5 rounded-lg shadow-sm hover:bg-white transition-colors z-10"
                        >
                            Launch Scanner
                        </Link>
                    </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-slate-200"></div>
                    <span className="text-slate-400 text-xs font-medium">OR</span>
                    <div className="flex-1 h-px bg-slate-200"></div>
                </div>

                {/* Manual Entry Card */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="size-14 rounded-xl bg-lime-20 flex items-center justify-center text-navy">
                            <span className="material-symbols-outlined text-3xl">edit_note</span>
                        </div>
                        <div>
                            <h3 className="text-navy font-bold text-lg font-[family-name:var(--font-display)]">
                                Manual Entry
                            </h3>
                            <p className="text-slate-400 text-sm">Enter details manually</p>
                        </div>
                    </div>

                    <Link
                        href="/manual"
                        className="block rounded-xl border-2 border-dashed border-slate-200 py-8 text-center"
                    >
                        <p className="text-slate-400 text-sm italic">
                            Standard expense form
                        </p>
                    </Link>
                </div>

                {/* Brand footer */}
                <p className="text-center text-slate-400 text-[10px] font-medium uppercase tracking-widest mt-10">
                    John Salde Consulting — Secure Billing
                </p>
            </div>

            <BottomNav />
        </>
    );
}
