"use client";

import BottomNav from "@/components/BottomNav";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { user, signOut, loading } = useAuth();
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut();
        router.push("/login");
    };

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="size-8 border-3 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            </div>
        );
    }

    const fullName = user?.user_metadata?.full_name || "User";
    const email = user?.email || "";
    const initials = fullName
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    return (
        <>
            {/* Header */}
            <header className="sticky top-0 z-40 flex items-center justify-center px-6 py-4 bg-white border-b border-slate-100">
                <h1 className="text-navy text-lg font-bold font-[family-name:var(--font-display)]">
                    Profile
                </h1>
            </header>

            <div className="flex-1 px-6 py-8 pb-24 overflow-y-auto scrollbar-hide page-transition">
                {/* Profile Card */}
                <div className="flex flex-col items-center mb-8">
                    <div className="size-20 rounded-full border-3 border-primary overflow-hidden bg-slate-200 mb-4">
                        <div className="w-full h-full bg-gradient-to-br from-navy to-cobalt flex items-center justify-center text-white font-bold text-2xl font-[family-name:var(--font-display)]">
                            {initials}
                        </div>
                    </div>
                    <h2 className="text-navy text-xl font-bold font-[family-name:var(--font-display)]">
                        {fullName}
                    </h2>
                    <p className="text-slate-400 text-sm">{email}</p>
                    <span className="mt-2 text-xs font-bold text-primary bg-lime-20 px-3 py-1 rounded-full">
                        Administrator
                    </span>
                </div>

                {/* Settings Menu */}
                <div className="space-y-2">
                    {[
                        { icon: "person", label: "Account Settings", desc: "Personal info, email" },
                        { icon: "notifications", label: "Notifications", desc: "Push alerts, email digests" },
                        { icon: "security", label: "Security", desc: "Password, 2FA" },
                        { icon: "palette", label: "Appearance", desc: "Theme, display" },
                        { icon: "cloud_upload", label: "Data Export", desc: "Download reports" },
                        { icon: "help", label: "Help & Support", desc: "FAQs, contact us" },
                    ].map((item) => (
                        <button
                            key={item.label}
                            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors text-left cursor-pointer"
                        >
                            <div className="size-10 rounded-xl bg-slate-100 flex items-center justify-center text-navy shrink-0">
                                <span className="material-symbols-outlined text-xl">
                                    {item.icon}
                                </span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-navy font-semibold text-sm">{item.label}</p>
                                <p className="text-slate-400 text-xs">{item.desc}</p>
                            </div>
                            <span className="material-symbols-outlined text-slate-300 text-xl">
                                chevron_right
                            </span>
                        </button>
                    ))}
                </div>

                {/* Sign Out */}
                <button
                    onClick={handleSignOut}
                    className="w-full mt-6 py-3.5 rounded-xl border border-red-200 text-red-500 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
                >
                    <span className="material-symbols-outlined text-xl">logout</span>
                    Sign Out
                </button>

                {/* Version */}
                <p className="text-center text-slate-300 text-xs mt-6">
                    JS Expense Intelligence v1.0.0
                </p>
            </div>

            <BottomNav />
        </>
    );
}
