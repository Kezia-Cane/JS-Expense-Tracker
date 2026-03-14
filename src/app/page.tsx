"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import TopHeader from "@/components/TopHeader";
import TimeFilter from "@/components/TimeFilter";
import ExpenseCard from "@/components/ExpenseCard";
import FAB from "@/components/FAB";
import { formatCurrency } from "@/lib/dummy-data";
import { TimeFrame } from "@/lib/types";
import Link from "next/link";
import { useExpenses, useDashboardStats } from "@/hooks/useExpenses";

export default function DashboardPage() {
  const [timeFrame, setTimeFrame] = useState<TimeFrame>("Week");
  const { expenses, loading: expensesLoading } = useExpenses(timeFrame);
  const { stats, loading: statsLoading } = useDashboardStats(timeFrame);

  const recentExpenses = expenses.slice(0, 3);

  return (
    <>
      <TopHeader showNotification />

      {/* Time Filter - Sticky below header */}
      <div className="sticky top-[72px] z-30 bg-white px-6 py-2">
        <TimeFilter value={timeFrame} onChange={setTimeFrame} />
      </div>

      {/* Main Metrics */}
      <div className="px-6 py-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* Total Expenses Card */}
          <div className="col-span-2 bg-navy text-white p-5 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="absolute -right-4 -top-4 size-24 bg-primary/10 rounded-full blur-2xl"></div>
            <p className="text-primary text-xs font-bold uppercase tracking-wider mb-1">
              Total Expenses
            </p>
            {statsLoading ? (
              <div className="h-9 w-32 bg-white/10 animate-pulse rounded-lg"></div>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-[family-name:var(--font-display)] font-bold">
                  {formatCurrency(stats?.total || 0)}
                </span>
                <span className="text-primary text-xs font-medium flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-sm">
                    trending_up
                  </span>
                  {stats?.trend || 0}%
                </span>
              </div>
            )}
          </div>

          {/* Transactions Card */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">
              Transactions
            </p>
            {statsLoading ? (
              <div className="h-7 w-12 bg-slate-200 animate-pulse rounded-md"></div>
            ) : (
              <p className="text-navy text-xl font-[family-name:var(--font-display)] font-bold">
                {stats?.count || 0}
              </p>
            )}
          </div>

          {/* Top Category Card */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">
              Top Category
            </p>
            {statsLoading ? (
              <div className="h-7 w-20 bg-slate-200 animate-pulse rounded-md"></div>
            ) : (
              <p className="text-navy text-base font-[family-name:var(--font-display)] font-bold truncate">
                {stats?.topCategory.name} ({formatCurrency(stats?.topCategory.amount || 0)})
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Expenses Section */}
      <div className="flex-1 px-6 pb-24 overflow-y-auto scrollbar-hide">
        <div className="flex items-center justify-between mb-4 mt-2">
          <h3 className="text-navy text-lg font-bold font-[family-name:var(--font-display)]">
            Recent Expenses
          </h3>
          <Link
            href="/expenses"
            className="text-primary text-xs font-bold uppercase tracking-wide"
          >
            View All
          </Link>
        </div>
        <div className="space-y-3">
          {expensesLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-20 bg-slate-50 rounded-2xl animate-pulse border border-slate-100"></div>
            ))
          ) : recentExpenses.length > 0 ? (
            recentExpenses.map((expense) => (
              <ExpenseCard key={expense.id} expense={expense} />
            ))
          ) : (
            <div className="text-center py-12 text-slate-400">
              <span className="material-symbols-outlined text-4xl mb-2 block">
                receipt_long
              </span>
              <p className="text-sm">No expenses for this period</p>
            </div>
          )}
        </div>
      </div>

      <FAB />
      <BottomNav />
    </>
  );
}
