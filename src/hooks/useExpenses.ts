"use client";

import { useState, useEffect, useCallback } from "react";
import { expenseService } from "@/lib/services/expenses";
import { createClient } from "@/lib/supabase/client";
import { Expense, TimeFrame, CategoryBreakdown, SpendingTrend } from "@/lib/types";
import { useAuth } from "@/components/AuthProvider";

const supabase = createClient();

export function useExpenses(timeFrame?: TimeFrame) {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { user } = useAuth();

    const fetchExpenses = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const data = timeFrame
                ? await expenseService.getByTimeFrame(timeFrame)
                : await expenseService.getAll();
            setExpenses(data);
            setError(null);
        } catch (err: any) {
            setError(err.message || "Failed to load expenses");
        } finally {
            setLoading(false);
        }
    }, [timeFrame, user]);

    useEffect(() => {
        fetchExpenses();

        if (!user) return;

        // Enable Realtime for live updates
        const channel = supabase
            .channel('expenses_changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'expenses',
                    filter: `user_id=eq.${user.id}`,
                },
                () => {
                    // Refetch when any change occurs (Insert, Update, Delete)
                    fetchExpenses();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [fetchExpenses, user]);

    return { expenses, loading, error, refetch: fetchExpenses };
}

export function useDashboardStats(timeFrame: TimeFrame) {
    const [stats, setStats] = useState<{
        total: number;
        count: number;
        topCategory: { name: string; amount: number };
        trend: number;
    } | null>(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    const fetchStats = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const data = await expenseService.getStats(timeFrame);
            setStats(data);
        } catch (err: any) {
            console.error("Failed to fetch dashboard stats:", err.message || err);
        } finally {
            setLoading(false);
        }
    }, [timeFrame, user]);

    useEffect(() => {
        fetchStats();

        if (!user) return;

        const channel = supabase
            .channel('dashboard_stats_changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'expenses',
                    filter: `user_id=eq.${user.id}`,
                },
                () => {
                    fetchStats();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [fetchStats, user]);

    return { stats, loading };
}

export function useReportsData() {
    const [categoryBreakdown, setCategoryBreakdown] = useState<CategoryBreakdown[]>([]);
    const [spendingTrends, setSpendingTrends] = useState<SpendingTrend[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    const fetchReports = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const [breakdown, trends] = await Promise.all([
                expenseService.getCategoryBreakdown(),
                expenseService.getSpendingTrends()
            ]);
            setCategoryBreakdown(breakdown);
            setSpendingTrends(trends);
        } catch (err: any) {
            console.error("Failed to fetch reports data:", err.message || err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchReports();

        if (!user) return;

        const channel = supabase
            .channel('reports_changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'expenses',
                    filter: `user_id=eq.${user.id}`,
                },
                () => {
                    fetchReports();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [fetchReports, user]);

    return { categoryBreakdown, spendingTrends, loading };
}
