"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { storageService } from "@/lib/services/storage";

export default function ScanReceiptPage() {
    const router = useRouter();
    const { user } = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("Align receipt within frame");
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !user) return;

        setIsProcessing(true);
        setError(null);
        setProgress(10);
        setStatusText("Uploading to secure storage...");

        try {
            // 1. Upload to Supabase Storage
            const publicUrl = await storageService.uploadReceipt(file, user.id);
            setProgress(40);
            setStatusText("AI is analyzing receipt details...");

            // 2. Call our AI Scan API
            const response = await fetch("/api/scan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ imageUrl: publicUrl }),
            });

            if (!response.ok) throw new Error("AI analysis failed");

            const extraction = await response.json();
            setProgress(100);
            setStatusText("Extraction complete!");

            // 3. Redirect to Verify page with extracted data
            setTimeout(() => {
                const params = new URLSearchParams({
                    merchant: extraction.merchant,
                    amount: extraction.amount.toString(),
                    date: extraction.date,
                    category: extraction.category,
                    receipt_url: publicUrl,
                });
                router.push(`/verify?${params.toString()}`);
            }, 800);

        } catch (err: any) {
            console.error(err);
            setError(err.message || "Something went wrong during scan");
            setIsProcessing(false);
            setProgress(0);
            setStatusText("Failed to process receipt");
        }
    };

    const triggerFilePicker = () => {
        if (isProcessing) return;
        fileInputRef.current?.click();
    };

    return (
        <div className="fixed inset-0 bg-navy z-50 flex flex-col">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />

            {/* Header */}
            <header className="flex items-center justify-between px-5 py-4">
                <button
                    onClick={() => router.back()}
                    className="text-white p-1"
                    aria-label="Close scanner"
                >
                    <span className="material-symbols-outlined text-2xl">close</span>
                </button>
                <h1 className="text-white text-lg font-bold font-[family-name:var(--font-display)]">
                    Scan Receipt
                </h1>
                <div className="w-10" />
            </header>

            {/* Camera Viewfinder */}
            <div className="flex-1 px-5 pb-4 flex flex-col">
                <div className="flex-1 rounded-2xl relative overflow-hidden bg-slate-900 border border-white/5">
                    {/* Simulated camera background */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center">
                        <div className="text-center px-8 z-10">
                            {error && (
                                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-xs font-medium backdrop-blur-sm">
                                    {error}
                                </div>
                            )}
                            <span className="material-symbols-outlined text-6xl text-white/10 mb-4 block">
                                {isProcessing ? "rocket_launch" : "add_a_photo"}
                            </span>
                        </div>
                    </div>

                    {/* Viewfinder Corners */}
                    <div className="absolute inset-4">
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-primary rounded-tl-lg" />
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-3 border-r-3 border-primary rounded-tr-lg" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-3 border-l-3 border-primary rounded-bl-lg" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-3 border-r-3 border-primary rounded-br-lg" />
                    </div>

                    {/* Scanning Line (only when processing) */}
                    {isProcessing && (
                        <div className="absolute left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent scan-line pulse-glow" />
                    )}

                    {!isProcessing && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <p className="text-white/40 text-sm font-medium uppercase tracking-wider">
                                Choose or Capture Receipt
                            </p>
                        </div>
                    )}
                </div>

                {/* Instruction Text */}
                <div className="mt-4 text-center">
                    <p className={`text-sm inline-block px-5 py-2 rounded-full transition-all ${isProcessing ? 'bg-primary text-navy font-bold' : 'bg-white/10 text-white/60'}`}>
                        {statusText}
                    </p>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="px-6 pb-8">
                {/* Progress Bar */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-primary text-xs font-bold uppercase tracking-wider">
                            {isProcessing ? "Sprinting..." : "Ready to Scan"}
                        </span>
                        <span className="text-white/60 text-xs font-medium">
                            {progress}% Complete
                        </span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary rounded-full transition-all duration-700"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Capture Controls */}
                <div className="flex items-center justify-center gap-8">
                    {/* Capture/Upload Button */}
                    <button
                        onClick={triggerFilePicker}
                        disabled={isProcessing}
                        className="size-20 rounded-full bg-primary flex flex-col items-center justify-center shadow-2xl shadow-primary/40 active:scale-95 transition-transform disabled:opacity-70 disabled:grayscale"
                        aria-label="Capture receipt"
                    >
                        <span className="material-symbols-outlined text-4xl text-navy">
                            {isProcessing ? "sync" : "photo_camera"}
                        </span>
                    </button>
                </div>

                <p className="text-center text-primary/60 text-[10px] font-black uppercase tracking-[0.2em] mt-6">
                    Salde Smart Intelligence
                </p>
            </div>
        </div>
    );
}
