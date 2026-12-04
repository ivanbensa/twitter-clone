// components/Header.tsx

"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
    const { user, loading, logout } = useAuth();

    return (
        <header>
            <Link href="/">Twitter Clone</Link>
            <nav>
                {loading ? null : user ? (
                    <>
                        <Link href="/profile">@{user.username}</Link>
                        <button onClick={logout}>Log out</button>
                    </>
                ) : (
                    <Link href="/login">Log in</Link>
                )}
            </nav>
        </header>
    );
}