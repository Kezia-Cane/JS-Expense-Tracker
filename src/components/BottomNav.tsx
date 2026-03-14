"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { href: "/", icon: "grid_view", label: "Dashboard", filled: true },
    { href: "/expenses", icon: "receipt_long", label: "Expenses" },
    { href: "/add", icon: "document_scanner", label: "Scan", isCenter: true },
    { href: "/reports", icon: "bar_chart_4_bars", label: "Reports" },
    { href: "/profile", icon: "person", label: "Profile" },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 w-full max-w-md left-1/2 -translate-x-1/2 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50">
            {navItems.map((item) => {
                const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                const isDashboardActive = item.href === "/" && pathname === "/";

                if (item.isCenter) {
                    return (
                        <Link key={item.href} href={item.href} className="relative -top-2">
                            <div
                                className={`size-12 rounded-xl flex items-center justify-center shadow-lg transition-transform active:scale-95 ${isActive
                                    ? "bg-primary text-navy"
                                    : "bg-navy text-primary"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-2xl">
                                    {item.icon}
                                </span>
                            </div>
                        </Link>
                    );
                }

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex flex-col items-center gap-1 transition-colors ${isActive || isDashboardActive ? "text-primary" : "text-slate-400"
                            }`}
                    >
                        <span
                            className={`material-symbols-outlined ${(isActive || isDashboardActive) && item.filled
                                ? "fill-1"
                                : ""
                                }`}
                            style={
                                (isActive || isDashboardActive) && item.filled
                                    ? { fontVariationSettings: "'FILL' 1" }
                                    : {}
                            }
                        >
                            {item.icon}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-tighter">
                            {item.label}
                        </span>
                    </Link>
                );
            })}
        </nav>
    );
}
