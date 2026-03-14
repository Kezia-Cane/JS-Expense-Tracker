"use client";

import { getCategoryIcon, formatCurrency, formatDate } from "@/lib/dummy-data";
import { Expense } from "@/lib/types";
import Link from "next/link";

interface ExpenseCardProps {
    expense: Expense;
}

export default function ExpenseCard({ expense }: ExpenseCardProps) {
    const icon = getCategoryIcon(expense.category);

    return (
        <Link
            href={`/expenses/${expense.id}/edit`}
            className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm cursor-pointer active:scale-[0.98] transition-transform block"
        >
            <div className="size-12 rounded-xl bg-lime-20 flex items-center justify-center text-navy shrink-0">
                <span className="material-symbols-outlined font-bold">{icon}</span>
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="text-navy font-bold text-sm truncate font-[family-name:var(--font-display)]">
                    {expense.merchant_name}
                </h4>
                <p className="text-slate-400 text-xs">
                    {expense.category} • {formatDate(expense.expense_date)}
                </p>
            </div>
            <div className="text-right">
                <p className="text-navy font-bold text-sm font-[family-name:var(--font-display)]">
                    {formatCurrency(expense.amount)}
                </p>
                <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${expense.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : expense.status === "Pending"
                            ? "bg-slate-100 text-slate-500"
                            : "bg-red-100 text-red-700"
                        }`}
                >
                    {expense.status}
                </span>
            </div>
        </Link>
    );
}
