"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

interface TopHeaderProps {
    title?: string;
    showBack?: boolean;
    showNotification?: boolean;
    rightElement?: React.ReactNode;
}

export default function TopHeader({
    title,
    showBack = false,
    showNotification = false,
    rightElement,
}: TopHeaderProps) {
    const router = useRouter();
    const { user } = useAuth();

    const fullName = user?.user_metadata?.full_name || "John Salde";
    const initials = fullName
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    if (title) {
        return (
            <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
                <div className="flex items-center gap-3">
                    {showBack && (
                        <button
                            onClick={() => router.back()}
                            className="p-1 text-navy"
                            aria-label="Go back"
                        >
                            <span className="material-symbols-outlined text-2xl">
                                arrow_back
                            </span>
                        </button>
                    )}
                    <h1 className="text-navy text-lg font-bold font-[family-name:var(--font-display)]">
                        {title}
                    </h1>
                </div>
                {rightElement}
            </header>
        );
    }

    // Dashboard header
    return (
        <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-5 bg-white border-b border-slate-100">
            <div className="flex items-center gap-3">
                <div className="size-10 rounded-full border-2 border-primary overflow-hidden bg-slate-200">
                    <div className="w-full h-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white font-bold text-sm">
                        {initials}
                    </div>
                </div>
                <div>
                    <p className="text-xs text-slate-500 font-medium">Welcome back,</p>
                    <h2 className="text-navy text-lg font-bold leading-tight font-[family-name:var(--font-display)]">
                        {fullName}
                    </h2>
                </div>
            </div>
            {showNotification && (
                <button className="relative p-2 text-navy" aria-label="Notifications">
                    <span className="material-symbols-outlined text-2xl">
                        notifications
                    </span>
                    <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
            )}
        </header>
    );
}
