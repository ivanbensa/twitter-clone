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