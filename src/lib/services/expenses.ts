import { createClient } from "@/lib/supabase/client";
import { Expense, CategoryBreakdown, SpendingTrend, TimeFrame, CategoryName } from "@/lib/types";

const supabase = createClient();

export const expenseService = {
    // Fetch all expenses for current user
    async getAll(): Promise<Expense[]> {
        const { data, error } = await supabase
            .from("expenses")
            .select("*")
            .order("expense_date", { ascending: false });

        if (error) throw error;
        return data as Expense[];
    },

    // Fetch expenses filtered by time frame
    async getByTimeFrame(timeFrame: TimeFrame): Promise<Expense[]> {
        const now = new Date();
        let startDate = new Date();

        if (timeFrame === "Today") {
            startDate.setHours(0, 0, 0, 0);
        } else if (timeFrame === "Week") {
            startDate.setDate(now.getDate() - 7);
        } else if (timeFrame === "Month") {
            startDate.setMonth(now.getMonth());
            startDate.setDate(1);
            startDate.setHours(0, 0, 0, 0);
        }

        const { data, error } = await supabase
            .from("expenses")
            .select("*")
            .gte("expense_date", startDate.toISOString().split("T")[0])
            .lte("expense_date", now.toISOString().split("T")[0])
            .order("expense_date", { ascending: false });

        if (error) throw error;
        return data as Expense[];
    },

    // Fetch a single expense by ID
    async getById(id: string): Promise<Expense | null> {
        const { data, error } = await supabase
            .from("expenses")
            .select("*")
            .eq("id", id)
            .single();

        if (error) return null;
        return data as Expense;
    },

    // Create a new expense
    async create(expense: Omit<Expense, "id" | "created_at">): Promise<Expense> {
        const { data, error } = await supabase
            .from("expenses")
            .insert(expense)
            .select()
            .single();

        if (error) throw error;
        return data as Expense;
    },

    // Update an expense
    async update(id: string, updates: Partial<Expense>): Promise<Expense> {
        const { data, error } = await supabase
            .from("expenses")
            .update(updates)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;
        return data as Expense;
    },

    // Delete an expense
    async delete(id: string): Promise<void> {
        const { error } = await supabase
            .from("expenses")
            .delete()
            .eq("id", id);

        if (error) throw error;
    },

    // Get aggregated stats for dashboard
    async getStats(timeFrame: TimeFrame): Promise<{
        total: number;
        count: number;
        topCategory: { name: string; amount: number };
        trend: number;
    }> {
        const expenses = await this.getByTimeFrame(timeFrame);

        const total = expenses.reduce((sum, e) => sum + e.amount, 0);
        const count = expenses.length;

        const catMap: Record<string, number> = {};
        expenses.forEach((e) => {
            catMap[e.category] = (catMap[e.category] || 0) + e.amount;
        });

        const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
        const topCategory = sorted[0]
            ? { name: sorted[0][0], amount: sorted[0][1] }
            : { name: "None", amount: 0 };

        // Simple trend calculation (mocked for now, or could query previous period)
        return { total, count, topCategory, trend: 12 };
    },

    // Get category breakdown for reports
    async getCategoryBreakdown(): Promise<CategoryBreakdown[]> {
        const expenses = await this.getAll();
        const catMap: Record<string, { amount: number; color: string }> = {};

        const colors: Record<string, string> = {
            "Gas": "#C6E03D",
            "Car Rental": "#1D3B91",
            "Food": "#2563EB",
            "Cafe Orders": "#F59E0B",
            "Office Supplies": "#6366F1",
            "Utilities": "#EC4899",
            "Transport": "#10B981",
            "Others": "#94A3B8"
        };

        expenses.forEach((e) => {
            if (!catMap[e.category]) {
                catMap[e.category] = { amount: 0, color: colors[e.category] || "#94A3B8" };
            }
            catMap[e.category].amount += e.amount;
        });

        const total = Object.values(catMap).reduce((sum, c) => sum + c.amount, 0);

        return Object.entries(catMap).map(([name, data]) => ({
            name,
            amount: data.amount,
            color: data.color,
            percentage: total > 0 ? Math.round((data.amount / total) * 100) : 0
        })).sort((a, b) => b.amount - a.amount);
    },

    // Get spending trends (monthly totals)
    async getSpendingTrends(): Promise<SpendingTrend[]> {
        const { data, error } = await supabase
            .from("expenses")
            .select("amount, expense_date");

        if (error) throw error;

        const monthlyMap: Record<string, number> = {};
        const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

        // Initialize last 6 months
        const now = new Date();
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const label = months[d.getMonth()];
            monthlyMap[label] = 0;
        }

        data.forEach((e: any) => {
            const d = new Date(e.expense_date);
            const label = months[d.getMonth()];
            if (monthlyMap[label] !== undefined) {
                monthlyMap[label] += Number(e.amount);
            }
        });

        return Object.entries(monthlyMap).map(([month, amount]) => ({
            month,
            amount
        }));
    }
};
