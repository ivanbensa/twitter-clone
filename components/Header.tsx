// components/Header.tsx

//  Client Component
"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Header() {

    //  Accessing authentication state
    const { user, loading, logout } = useAuth();

    return (
        // Rendering the header
        <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-blue-100 bg-white px-5 py-4 shadow-sm sm:px-10">

            <Link
                href="/"
                className="text-2xl font-bold tracking-tight text-blue-600"
            >
                Let's Tweet
            </Link>

            <nav className="flex items-center gap-3 sm:gap-6">
                {loading ? null : user ? (
                    <>
                        <Link
                            href="/profile"
                            className="font-medium text-slate-700 transition hover:text-blue-600"
                        >
                            @{user.username}
                        </Link>

                        <button
                            onClick={logout}
                            className="cursor-pointer rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                        >
                            Log out
                        </button>
                    </>
                ) : (
                    <Link
                        href="/login"
                        className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Log in
                    </Link>
                )}
            </nav>
        </header>
    );
}