"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import TopHeader from "@/components/TopHeader";
import { formatCurrency } from "@/lib/dummy-data";
import { useReportsData } from "@/hooks/useExpenses";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

type ReportPeriod = "Weekly" | "Monthly" | "Yearly";

export default function ReportsPage() {
    const [period, setPeriod] = useState<ReportPeriod>("Monthly");
    const { categoryBreakdown, spendingTrends, loading } = useReportsData();

    const totalSpent = categoryBreakdown.reduce((sum, c) => sum + c.amount, 0);

    return (
        <>
            <TopHeader
                title="Spending Intelligence"
                showBack={true}
                rightElement={
                    <button className="p-1 text-navy" aria-label="More options">
                        <span className="material-symbols-outlined">more_vert</span>
                    </button>
                }
            />

            {/* Period Toggle - Consistent with Dashboard layout */}
            <div className="sticky top-[72px] z-30 bg-white px-6 py-2 border-b border-slate-50">
                <div className="flex h-11 items-center justify-center rounded-xl bg-slate-100 p-1">
                    {(["Weekly", "Monthly", "Yearly"] as ReportPeriod[]).map((p) => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-semibold transition-all ${period === p
                                ? "bg-white text-navy shadow-sm"
                                : "text-slate-500"
                                }`}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 px-6 pb-24 overflow-y-auto scrollbar-hide page-transition">
                {/* Total Spent Card */}
                <div className="bg-navy text-white p-5 rounded-2xl shadow-lg relative overflow-hidden mb-6 mt-4">
                    <div className="absolute right-4 top-4 opacity-10">
                        <span className="material-symbols-outlined text-5xl">
                            analytics
                        </span>
                    </div>
                    {/* Premium glow effect matched from dashboard */}
                    <div className="absolute -right-4 -top-4 size-24 bg-primary/10 rounded-full blur-2xl"></div>

                    <p className="text-primary text-xs font-bold uppercase tracking-wider mb-1">
                        Total Spent (All Time)
                    </p>
                    <div className="flex items-baseline gap-2 mb-1">
                        {loading ? (
                            <div className="h-9 w-32 bg-white/10 animate-pulse rounded-lg"></div>
                        ) : (
                            <>
                                <span className="text-3xl font-[family-name:var(--font-display)] font-bold">
                                    {formatCurrency(totalSpent)}
                                </span>
                                <span className="text-primary text-xs font-medium flex items-center gap-0.5">
                                    <span className="material-symbols-outlined text-sm">
                                        trending_up
                                    </span>
                                    12.4%
                                </span>
                            </>
                        )}
                    </div>
                    <p className="text-slate-400 text-xs">
                        Based on your spending across all categories
                    </p>
                </div>

                {/* Spending Trend Chart */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <h3 className="text-navy font-bold text-base font-[family-name:var(--font-display)]">
                                Spending Trend
                            </h3>
                            <p className="text-slate-400 text-xs">
                                Activity over the last 6 months
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm min-h-[210px]">
                        {loading ? (
                            <div className="w-full h-[180px] bg-slate-50 animate-pulse rounded-lg"></div>
                        ) : (
                            <ResponsiveContainer width="100%" height={180}>
                                <AreaChart data={spendingTrends}>
                                    <defs>
                                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#C6E03D" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#C6E03D" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="month"
                                        tickLine={false}
                                        axisLine={false}
                                        tick={{ fontSize: 11, fill: "#94A3B8", fontWeight: 600 }}
                                        dy={8}
                                    />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{
                                            background: "#1d2012",
                                            border: "none",
                                            borderRadius: "8px",
                                            color: "#fff",
                                            fontSize: "12px",
                                            padding: "8px 12px",
                                        }}
                                        formatter={(value) => [formatCurrency(value as number), "Spent"]}
                                        labelStyle={{ color: "#C6E03D", fontWeight: 700 }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="amount"
                                        stroke="#C6E03D"
                                        strokeWidth={2.5}
                                        fill="url(#colorAmount)"
                                        dot={false}
                                        activeDot={{
                                            r: 5,
                                            fill: "#C6E03D",
                                            stroke: "#1d2012",
                                            strokeWidth: 2,
                                        }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-navy font-bold text-base font-[family-name:var(--font-display)]">
                            Category Breakdown
                        </h3>
                    </div>

                    <div className="space-y-4">
                        {loading ? (
                            [1, 2, 3].map((i) => (
                                <div key={i} className="space-y-2">
                                    <div className="h-4 w-3/4 bg-slate-50 animate-pulse rounded"></div>
                                    <div className="h-1.5 w-full bg-slate-50 animate-pulse rounded-full"></div>
                                </div>
                            ))
                        ) : categoryBreakdown.length > 0 ? (
                            categoryBreakdown.map((cat) => (
                                <div key={cat.name}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="size-2.5 rounded-full"
                                                style={{ backgroundColor: cat.color }}
                                            />
                                            <span className="text-navy text-sm font-medium">
                                                {cat.name}
                                            </span>
                                        </div>
                                        <span className="text-navy font-bold text-sm font-[family-name:var(--font-display)]">
                                            {formatCurrency(cat.amount)}
                                        </span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-700"
                                            style={{
                                                width: `${cat.percentage}%`,
                                                backgroundColor: cat.color,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center text-slate-400 text-sm py-4">No data available</p>
                        )}
                    </div>
                </div>
            </div>

            <BottomNav />
        </>
    );
}
