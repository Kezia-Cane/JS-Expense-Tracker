import Link from "next/link";

export default function FAB() {
    return (
        <Link
            href="/add"
            className="absolute bottom-24 right-6 size-14 bg-primary text-navy rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-20"
            aria-label="Add new expense"
        >
            <span className="material-symbols-outlined text-3xl font-bold">add</span>
        </Link>
    );
}
