"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            router.push("/");
        }
    };

    return (
        <div className="flex-1 flex flex-col px-8 py-12 justify-center">
            {/* Brand Header */}
            <div className="mb-12 text-center">
                <div className="inline-flex items-center justify-center size-16 bg-navy rounded-2xl mb-4 shadow-lg shadow-navy/20">
                    <span className="material-symbols-outlined text-primary text-3xl">
                        payments
                    </span>
                </div>
                <h1 className="text-2xl font-bold text-navy font-[family-name:var(--font-display)]">
                    Welcome Back
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                    JS Expense Intelligence System
                </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
                {error && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-500 text-xs font-medium flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {error}
                    </div>
                )}

                <div>
                    <label className="block text-navy text-xs font-bold uppercase tracking-wider mb-2">
                        Email Address
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">
                            mail
                        </span>
                        <input
                            type="email"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-navy text-xs font-bold uppercase tracking-wider mb-2">
                        Password
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-xl">
                            lock
                        </span>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 text-navy text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-primary text-navy font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 mt-4 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <div className="size-5 border-2 border-navy/20 border-t-navy rounded-full animate-spin"></div>
                    ) : (
                        <>
                            <span>Sign In</span>
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 text-center text-sm">
                <p className="text-slate-500">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-navy font-bold hover:text-primary transition-colors">
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
}
