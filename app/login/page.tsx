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
        <main>
            <h1>Log in or register</h1>

            {/* Handling form submission */}
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    submit(login);
                }}
            >

                {/* Controlled input fields */}
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password (min. 8 characters)"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />

                {/* Login and registration buttons */}
                <button type="submit">Log in</button>

                <button type="button" onClick={() => submit(register)}>
                    Register
                </button>
            </form>

            {/* Conditional error rendering */}
            {error && <p role="alert">{error}</p>}
        </main>
    );
}