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
    if (loading || !user) return <p className="mt-12 text-center text-slate-500">Loading…</p>;

    //  Rendering the protected profile
    return (
        <main className="mx-auto mt-12 w-full max-w-2xl rounded-2xl border border-blue-100 bg-white p-8 text-center shadow-sm sm:mt-20 sm:p-12">
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-blue-600">
                @{user.username}
            </h1>
            <p className="leading-relaxed text-slate-500">
                Only logged-in users get to see this page.
            </p>
        </main>
    );
}