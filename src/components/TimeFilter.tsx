"use client";

import { TimeFrame } from "@/lib/types";

interface TimeFilterProps {
    value: TimeFrame;
    onChange: (value: TimeFrame) => void;
}

const options: TimeFrame[] = ["Today", "Week", "Month"];

export default function TimeFilter({ value, onChange }: TimeFilterProps) {
    return (
        <div className="flex h-11 items-center justify-center rounded-xl bg-slate-100 p-1">
            {options.map((option) => (
                <button
                    key={option}
                    onClick={() => onChange(option)}
                    className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-semibold transition-all ${value === option
                            ? "bg-white text-navy shadow-sm"
                            : "text-slate-500"
                        }`}
                >
                    {option}
                </button>
            ))}
        </div>
    );
}
