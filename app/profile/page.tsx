// app/profile/page.tsx

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Wait until loading is over, otherwise logged-in users get bounced too
        if (!loading && !user) {
            router.replace("/login");
        }
    }, [loading, user, router]);

    if (loading || !user) return <p>Loading…</p>;

    return (
        <main>
            <h1>@{user.username}</h1>
            <p>Only logged-in users get to see this page.</p>
        </main>
    );
}

