export type TimeFrame = "Today" | "Week" | "Month";

export type PaymentMethod = "Cash" | "GCash" | "Bank";

export type ExpenseStatus = "Pending" | "Approved" | "Rejected";

export type CategoryName =
    | "Gas"
    | "Car Rental"
    | "Food"
    | "Cafe Orders"
    | "Office Supplies"
    | "Utilities"
    | "Transport"
    | "Others";

export interface Expense {
    id: string;
    user_id: string;
    merchant_name: string;
    category: CategoryName;
    amount: number;
    expense_date: string; // ISO date string
    payment_method: PaymentMethod;
    notes: string;
    receipt_url: string | null;
    status: ExpenseStatus;
    created_at: string;
}

export interface Category {
    id: string;
    name: CategoryName;
    icon: string; // Material Symbol name
}

export interface ExpenseFilter {
    category: CategoryName | "All";
    dateRange: string;
    searchQuery: string;
}

export interface MonthlyGroup {
    month: string; // e.g., "MARCH 2026"
    expenses: Expense[];
}

export interface CategoryBreakdown {
    name: string;
    amount: number;
    color: string;
    percentage: number;
}

export interface SpendingTrend {
    month: string;
    amount: number;
}
