"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { useAuth } from "@/components/AuthProvider";
import { expenseService } from "@/lib/services/expenses";
import { CategoryName, PaymentMethod } from "@/lib/types";

const expenseCategories: CategoryName[] = [
    "Gas",
    "Car Rental",
    "Food",
    "Cafe Orders",
    "Office Supplies",
    "Utilities",
    "Transport",
    "Others",
];

export default function ManualEntryPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [merchantName, setMerchantName] = useState("");
    const [category, setCategory] = useState<CategoryName | "">("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash");
    const [notes, setNotes] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        if (!merchantName || !category || !amount || !date) return;

        setSaving(true);
        setError(null);

        try {
            await expenseService.create({
                user_id: user.id,
                merchant_name: merchantName,
                category: category as CategoryName,
                amount: parseFloat(amount),
                expense_date: date,
                payment_method: paymentMethod,
                notes: notes,
                receipt_url: null,
                status: "Approved", // Defaulting to approved for manual entries
            });
            router.push("/expenses");
        } catch (err: any) {
            setError(err.message || "Failed to save expense");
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
                        Manual Entry
                    </h1>
                </div>
            </header>

            <div className="flex-1 px-6 py-5 pb-24 overflow-y-auto scrollbar-hide page-transition">
                {/* Title */}
                <div className="mb-6">
                    <h2 className="text-navy text-xl font-bold font-[family-name:var(--font-display)]">
                        Expense Details
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                        Enter the details for {user?.user_metadata?.full_name || "your account"}
                    </p>
                </div>

                <form onSubmit={handleSave}>
                    {error && (
                        <div className="mb-5 p-4 bg-red-50 border border-red-100 rounded-xl text-red-500 text-xs font-medium flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">error</span>
                            {error}
                        </div>
                    )}

                    {/* Merchant Name */}
                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">
                            Merchant Name
                        </label>
                        <input
                            type="text"
                            value={merchantName}
                            onChange={(e) => setMerchantName(e.target.value)}
                            placeholder="e.g. Shell, Starbucks, etc."
                            required
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-slate-400 bg-white"
                        />
                    </div>

                    {/* Category */}
                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">
                            Category
                        </label>
                        <div className="relative">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value as CategoryName)}
                                required
                                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none bg-white"
                            >
                                <option value="" disabled>
                                    Select Category
                                </option>
                                {expenseCategories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 pointer-events-none">
                                expand_more
                            </span>
                        </div>
                    </div>

                    {/* Amount */}
                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">
                            Amount
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">
                                ₱
                            </span>
                            <input
                                type="number"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                required
                                className="w-full pl-8 pr-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    {/* Date */}
                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">
                            Date
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 pointer-events-none">
                                calendar_today
                            </span>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">
                            Payment Method
                        </label>
                        <div className="flex h-11 items-center justify-center rounded-xl bg-slate-100 p-1">
                            {(["Cash", "GCash", "Bank"] as PaymentMethod[]).map((method) => (
                                <button
                                    key={method}
                                    type="button"
                                    onClick={() => setPaymentMethod(method)}
                                    className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-semibold transition-all ${paymentMethod === method
                                        ? "bg-white text-navy shadow-sm"
                                        : "text-slate-500"
                                        }`}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="mb-8">
                        <label className="text-navy font-semibold text-sm block mb-2">
                            Notes (Optional)
                        </label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add additional details..."
                            rows={4}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-y placeholder:text-slate-400"
                        />
                    </div>

                    {/* Save Button */}
                    <button
                        type="submit"
                        disabled={saving || !category || !amount || !date || !merchantName}
                        className="w-full bg-primary text-navy font-bold py-4 rounded-xl text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="material-symbols-outlined text-xl">save</span>
                        {saving ? "Saving..." : "Save Expense"}
                    </button>
                </form>
            </div>

            <BottomNav />
        </>
    );
}
