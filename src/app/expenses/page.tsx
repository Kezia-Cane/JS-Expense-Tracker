"use client";

import { useState, useMemo } from "react";
import BottomNav from "@/components/BottomNav";
import ExpenseCard from "@/components/ExpenseCard";
import { useExpenses } from "@/hooks/useExpenses";

const categoryFilters = [
    "All Categories",
    "Gas",
    "Car Rental",
    "Food",
    "Cafe Orders",
    "Office Supplies",
    "Utilities",
    "Transport",
    "Others",
];

const dateFilters = ["Last 30 Days", "Last 7 Days", "Last 3 Months", "All Time"];

export default function ExpenseRecordsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [selectedDate, setSelectedDate] = useState("All Time"); // Default to fetch all
    const { expenses, loading } = useExpenses();

    const filteredExpenses = useMemo(() => {
        return expenses.filter((exp) => {
            // Search filter
            if (
                searchQuery &&
                !exp.merchant_name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                !exp.category.toLowerCase().includes(searchQuery.toLowerCase())
            ) {
                return false;
            }
            // Category filter
            if (
                selectedCategory !== "All Categories" &&
                exp.category !== selectedCategory
            ) {
                return false;
            }
            return true;
        });
    }, [expenses, searchQuery, selectedCategory]);

    // Group by month
    const groupedExpenses = useMemo(() => {
        const groups: Record<string, typeof filteredExpenses> = {};
        filteredExpenses.forEach((exp) => {
            const date = new Date(exp.expense_date);
            const key = date
                .toLocaleDateString("en-US", { month: "long", year: "numeric" })
                .toUpperCase();
            if (!groups[key]) groups[key] = [];
            groups[key].push(exp);
        });
        return Object.entries(groups);
    }, [filteredExpenses]);

    return (
        <>
            {/* Header */}
            <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <a href="/" className="p-1 text-navy" aria-label="Go back">
                        <span className="material-symbols-outlined text-2xl">
                            arrow_back
                        </span>
                    </a>
                    <h1 className="text-navy text-lg font-bold font-[family-name:var(--font-display)]">
                        Expense Records
                    </h1>
                </div>
                <span className="text-xs text-primary font-bold bg-lime-20 px-2.5 py-1 rounded-full">
                    JS Consulting
                </span>
            </header>

            {/* Search Bar & Filters - Sticky below header */}
            <div className="sticky top-[72px] z-30 bg-white px-6 pt-4 pb-2">
                {/* Search Bar */}
                <div className="relative mb-4">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">
                        search
                    </span>
                    <input
                        type="text"
                        placeholder="Search expenses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-slate-400 bg-white"
                    />
                </div>

                {/* Filter Chips */}
                <div className="flex gap-2 mb-3 overflow-x-auto scrollbar-hide pb-1">
                    <div className="relative shrink-0">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="appearance-none bg-primary text-navy text-xs font-bold px-3 py-2 rounded-lg pr-7 cursor-pointer"
                        >
                            {categoryFilters.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 material-symbols-outlined text-navy text-xs pointer-events-none">
                            expand_more
                        </span>
                    </div>

                    <div className="relative shrink-0">
                        <select
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="appearance-none bg-white border border-slate-200 text-navy text-xs font-medium px-3 py-2 rounded-lg pr-7 cursor-pointer"
                        >
                            {dateFilters.map((d) => (
                                <option key={d} value={d}>
                                    {d}
                                </option>
                            ))}
                        </select>
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xs pointer-events-none">
                            expand_more
                        </span>
                    </div>

                    <button className="shrink-0 bg-white border border-slate-200 text-navy text-xs font-medium px-3 py-2 rounded-lg">
                        Amount ↕
                    </button>
                </div>
            </div>

            {/* Scrollable Expense List */}
            <div className="px-6 pb-24">
                {loading ? (
                    <div className="space-y-4 py-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-20 bg-slate-50 rounded-2xl animate-pulse border border-slate-100"></div>
                        ))}
                    </div>
                ) : (
                    <>
                        {/* Expense Groups */}
                        {groupedExpenses.map(([month, expenses]) => (
                            <div key={month} className="mb-6">
                                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3">
                                    {month}
                                </h3>
                                <div className="space-y-3">
                                    {expenses.map((expense) => (
                                        <ExpenseCard key={expense.id} expense={expense} />
                                    ))}
                                </div>
                            </div>
                        ))}

                        {groupedExpenses.length === 0 && (
                            <div className="text-center py-16 text-slate-400">
                                <span className="material-symbols-outlined text-5xl mb-3 block">
                                    search_off
                                </span>
                                <p className="text-sm font-medium">No expenses found</p>
                                <p className="text-xs mt-1">Try adjusting your search or filters</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            <BottomNav />
        </>
    );
}
