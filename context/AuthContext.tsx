// context/AuthContext.tsx

"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

type AuthUser = { username: string };

type AuthContextValue = {
    user: AuthUser | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    register: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

// null = "no provider above us". The useAuth hook below turns that into a clear error.

//  Creating the authentication context
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {

    //  Managing authentication state
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true); // true until /api/auth/me answered

    // Ask the server who we are. The server is the source of truth, not localStorage.

    //  Checking authentication on application load
    useEffect(() => {
        async function loadUser() {
            try {
                const res = await fetch("/api/auth/me");
                const data = await res.json();
                setUser(data.user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        loadUser();
    }, []);

    // both routes answer with { user }

    //  Handling login and registration
    async function authenticate(
        mode: "login" | "register",
        username: string,
        password: string
    ) {
        const res = await fetch(`/api/auth/${mode}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.error ?? "Something went wrong");
        }

        setUser(data.user);
    }

    //  Defining login and registration functions
    const login = (username: string, password: string) =>
        authenticate("login", username, password);

    const register = (username: string, password: string) =>
        authenticate("register", username, password);

    async function logout() {
        await fetch("/api/auth/logout", { method: "POST" });
        setUser(null);
    }

    //  Providing global authentication state
    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// A small hook so components don't have to import useContext + AuthContext.
// Because it throws when there is no provider, the return type is never null.

//  Creating a custom authentication hook
export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside <AuthProvider>");
    }

    return context;
}