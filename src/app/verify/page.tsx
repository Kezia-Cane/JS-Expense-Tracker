"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { useAuth } from "@/components/AuthProvider";
import { expenseService } from "@/lib/services/expenses";
import { CategoryName } from "@/lib/types";

const categories: CategoryName[] = [
    "Gas",
    "Car Rental",
    "Food",
    "Cafe Orders",
    "Office Supplies",
    "Utilities",
    "Transport",
    "Others",
];

function VerifyDetailsContent() {
    const router = useRouter();
    const { user } = useAuth();
    const searchParams = useSearchParams();

    const [formData, setFormData] = useState({
        merchantName: "",
        category: "Gas" as CategoryName,
        amount: "",
        date: new Date().toISOString().split("T")[0],
        notes: "",
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Sync from URL params on mount
    useEffect(() => {
        setFormData({
            merchantName: searchParams.get("merchant") || "New Merchant",
            category: (searchParams.get("category") as CategoryName) || "Gas",
            amount: searchParams.get("amount") || "0.00",
            date: searchParams.get("date") || new Date().toISOString().split("T")[0],
            notes: "",
        });
    }, [searchParams]);

    const handleSave = async () => {
        if (!user) return;
        setSaving(true);
        setError(null);

        try {
            await expenseService.create({
                user_id: user.id,
                merchant_name: formData.merchantName,
                category: formData.category,
                amount: parseFloat(formData.amount.replace(/,/g, "")),
                expense_date: formData.date,
                payment_method: "Cash",
                notes: formData.notes,
                receipt_url: searchParams.get("receipt_url") || null,
                status: "Approved",
            });
            router.push("/expenses");
        } catch (err: any) {
            setError(err.message || "Failed to save verified expense");
            setSaving(false);
        }
    };

    return (
        <>
            {/* Header */}
            <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => router.back()}
                        className="p-1 text-navy"
                        aria-label="Go back"
                    >
                        <span className="material-symbols-outlined text-2xl">
                            arrow_back
                        </span>
                    </button>
                    <h1 className="text-navy text-lg font-bold font-[family-name:var(--font-display)]">
                        Verify Details
                    </h1>
                </div>
            </header>

            <div className="flex-1 px-6 py-5 pb-24 overflow-y-auto scrollbar-hide page-transition">
                {/* AI Extraction Banner */}
                <div className="bg-lime-20 rounded-xl p-4 mb-6 flex items-center gap-3">
                    <div className="size-8 rounded-full bg-primary/40 flex items-center justify-center">
                        <span className="material-symbols-outlined text-navy text-lg">
                            check_circle
                        </span>
                    </div>
                    <div>
                        <p className="text-navy font-bold text-sm">
                            Extraction Result
                        </p>
                        <p className="text-navy/60 text-xs">
                            Review and confirm the details below
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="mb-5 p-4 bg-red-50 border border-red-100 rounded-xl text-red-500 text-xs font-medium flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                    </div>
                )}

                {/* Merchant Name */}
                <div className="mb-5">
                    <label className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">
                        Merchant Name
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            value={formData.merchantName}
                            onChange={(e) =>
                                setFormData({ ...formData, merchantName: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy font-medium text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary text-lg">
                            auto_fix_high
                        </span>
                    </div>
                </div>

                {/* Category */}
                <div className="mb-5">
                    <label className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">
                        Category
                    </label>
                    <div className="relative">
                        <select
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({ ...formData, category: e.target.value as CategoryName })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy font-medium text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none bg-white"
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg pointer-events-none">
                            expand_more
                        </span>
                    </div>
                </div>

                {/* Amount & Date Row */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <div>
                        <label className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">
                            Amount (₱)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            value={formData.amount}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    amount: e.target.value,
                                })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy font-medium text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">
                            Date
                        </label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) =>
                                setFormData({ ...formData, date: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy font-medium text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                        />
                    </div>
                </div>

                {/* Notes */}
                <div className="mb-6">
                    <label className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">
                        Notes (Optional)
                    </label>
                    <textarea
                        value={formData.notes}
                        onChange={(e) =>
                            setFormData({ ...formData, notes: e.target.value })
                        }
                        placeholder="Add details about this expense..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none placeholder:text-slate-400"
                    />
                </div>

                {/* Receipt Preview */}
                <div className="mb-6">
                    <label className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">
                        {searchParams.get("receipt_url") ? "Extracted Receipt" : "Receipt Image"}
                    </label>
                    <div className="rounded-xl border-2 border-dashed border-slate-200 overflow-hidden relative h-64 bg-slate-50 flex items-center justify-center">
                        {searchParams.get("receipt_url") ? (
                            <img
                                src={searchParams.get("receipt_url")!}
                                alt="Receipt"
                                className="h-full w-full object-contain"
                            />
                        ) : (
                            <div className="text-center p-6 text-slate-400">
                                <span className="material-symbols-outlined text-4xl mb-2">image_not_supported</span>
                                <p className="text-xs">No receipt preview available</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Save Button */}
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="w-full bg-primary text-navy font-bold py-4 rounded-xl text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20 disabled:opacity-70"
                >
                    <span className="material-symbols-outlined text-xl">save</span>
                    {saving ? "Saving..." : "Save Expense"}
                </button>
            </div>

            <BottomNav />
        </>
    );
}

export default function VerifyDetailsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        }>
            <VerifyDetailsContent />
        </Suspense>
    );
}
