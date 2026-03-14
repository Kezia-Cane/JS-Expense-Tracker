"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import { useAuth } from "@/components/AuthProvider";
import { expenseService } from "@/lib/services/expenses";
import { CategoryName, PaymentMethod, Expense } from "@/lib/types";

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

export default function EditExpensePage() {
    const router = useRouter();
    const { id } = useParams();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        merchantName: "",
        category: "" as CategoryName | "",
        amount: "",
        date: "",
        paymentMethod: "Cash" as PaymentMethod,
        notes: "",
    });

    useEffect(() => {
        const fetchExpense = async () => {
            if (!id || typeof id !== "string") return;
            try {
                const data = await expenseService.getById(id);
                if (data) {
                    setFormData({
                        merchantName: data.merchant_name,
                        category: data.category,
                        amount: data.amount.toString(),
                        date: data.expense_date,
                        paymentMethod: data.payment_method,
                        notes: data.notes || "",
                    });
                } else {
                    setError("Expense not found");
                }
            } catch (err: any) {
                setError(err.message || "Failed to load expense");
            } finally {
                setLoading(false);
            }
        };
        fetchExpense();
    }, [id]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !id || typeof id !== "string") return;
        setSaving(true);
        setError(null);

        try {
            await expenseService.update(id, {
                merchant_name: formData.merchantName,
                category: formData.category as CategoryName,
                amount: parseFloat(formData.amount),
                expense_date: formData.date,
                payment_method: formData.paymentMethod,
                notes: formData.notes,
            });
            router.push("/expenses");
        } catch (err: any) {
            setError(err.message || "Failed to update expense");
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!id || typeof id !== "string" || !confirm("Are you sure you want to delete this expense?")) return;
        setDeleting(true);
        try {
            await expenseService.delete(id);
            router.push("/expenses");
        } catch (err: any) {
            setError(err.message || "Failed to delete expense");
            setDeleting(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>;
    }

    return (
        <>
            <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <button onClick={() => router.back()} className="p-1 text-navy">
                        <span className="material-symbols-outlined text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-navy text-lg font-bold font-[family-name:var(--font-display)]">Edit Expense</h1>
                </div>
                <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="text-red-500 p-1 active:opacity-50"
                >
                    <span className="material-symbols-outlined">{deleting ? "hourglass_empty" : "delete"}</span>
                </button>
            </header>

            <div className="flex-1 px-6 py-5 pb-24 overflow-y-auto scrollbar-hide page-transition">
                <form onSubmit={handleUpdate}>
                    {error && (
                        <div className="mb-5 p-4 bg-red-50 border border-red-100 rounded-xl text-red-500 text-xs font-medium flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">error</span>
                            {error}
                        </div>
                    )}

                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">Merchant Name</label>
                        <input
                            type="text"
                            value={formData.merchantName}
                            onChange={(e) => setFormData({ ...formData, merchantName: e.target.value })}
                            required
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">Category</label>
                        <div className="relative">
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value as CategoryName })}
                                required
                                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none bg-white"
                            >
                                {expenseCategories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 pointer-events-none">expand_more</span>
                        </div>
                    </div>

                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">₱</span>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                required
                                className="w-full pl-8 pr-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </div>
                    </div>

                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">Date</label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            required
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="text-navy font-semibold text-sm block mb-2">Payment Method</label>
                        <div className="flex h-11 items-center justify-center rounded-xl bg-slate-100 p-1">
                            {(["Cash", "GCash", "Bank"] as PaymentMethod[]).map((method) => (
                                <button
                                    key={method}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, paymentMethod: method })}
                                    className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-semibold transition-all ${formData.paymentMethod === method ? "bg-white text-navy shadow-sm" : "text-slate-500"}`}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-8">
                        <label className="text-navy font-semibold text-sm block mb-2">Notes (Optional)</label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            rows={4}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-y"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-primary text-navy font-bold py-4 rounded-xl text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20 disabled:opacity-50"
                    >
                        <span className="material-symbols-outlined text-xl">save</span>
                        {saving ? "Updating..." : "Update Expense"}
                    </button>
                </form>
            </div>
            <BottomNav />
        </>
    );
}
