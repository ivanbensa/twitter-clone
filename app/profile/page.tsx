// app/profile/page.tsx

//  Client Component
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {

    //  Accessing authentication and navigation
    const { user, loading } = useAuth();
    const router = useRouter();

    //  Checking authentication and redirecting
    useEffect(() => {
        // Wait until loading is over, otherwise logged-in users get bounced too
        if (!loading && !user) {
            router.replace("/login");
        }
    }, [loading, user, router]);

    //  Handling the loading state
    if (loading || !user) return <p>Loading…</p>;

    //  Rendering the protected profile
    return (
        <main>
            <h1>@{user.username}</h1>
            <p>Only logged-in users get to see this page.</p>
        </main>
    );
}

