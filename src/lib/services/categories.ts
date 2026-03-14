import { createClient } from "@/lib/supabase/client";
import { Category } from "@/lib/types";

const supabase = createClient();

export const categoryService = {
    async getAll(): Promise<Category[]> {
        const { data, error } = await supabase
            .from("categories")
            .select("*")
            .order("name");

        if (error) throw error;

        // Map icons (database only has names)
        const iconMap: Record<string, string> = {
            "Gas": "local_gas_station",
            "Car Rental": "directions_car",
            "Food": "restaurant",
            "Cafe Orders": "local_cafe",
            "Office Supplies": "edit_note",
            "Utilities": "bolt",
            "Transport": "directions_bus",
            "Others": "more_horiz",
        };

        return (data as any[]).map(cat => ({
            ...cat,
            icon: iconMap[cat.name] || "payments"
        }));
    }
};
