// app/login/page.tsx

//  Client Component
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {

    //  Accessing authentication and navigation
    const { login, register } = useAuth();
    const router = useRouter();

    //  Managing form state
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // action is either login or register from the context

    //  Handling authentication submission
    async function submit(
        action: (username: string, password: string) => Promise<void>
    ) {
        setError("");

        //  Executing authentication and redirecting
        try {
            await action(username, password);
            router.push("/profile");

            //  Handling authentication errors
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        }
    }

    return (
        <main className="mx-auto mt-12 w-full max-w-md rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:mt-20 sm:p-8">

            <h1 className="mb-8 text-center text-2xl font-bold tracking-tight text-slate-900">
                Log in or register
            </h1>

            {/* Handling form submission */}
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    submit(login);
                }}
                className="flex flex-col gap-4"
            >

                {/* Controlled input fields */}
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />

                <input
                    type="password"
                    placeholder="Password (min. 8 characters)"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />

                {/* Login and registration buttons */}
                <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                    Log in
                </button>

                <button
                    type="button"
                    onClick={() => submit(register)}
                    className="cursor-pointer rounded-xl border border-blue-200 px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                    Register
                </button>
            </form>

            {/* Conditional error rendering */}
            {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">{error}</p>}
        </main>
    );
}