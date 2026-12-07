// context/LikesContext.tsx

"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { useAuth } from "@/context/AuthContext";

type LikesContextValue = {
    likedTweetIds: string[];
    toggleLike: (tweetId: string) => Promise<void>;
};


//  Creating the likes context
const LikesContext = createContext<LikesContextValue | null>(null);

export function LikesProvider({ children }: { children: ReactNode }) {

    //  Accessing authentication and managing state
    const { user } = useAuth();
    const [likedIds, setLikedIds] = useState<string[]>([]);

    // Load this user's likes from the server whenever the user changes

    //  Loading user likes
    useEffect(() => {
        if (!user) return;

        async function loadLikes() {
            const res = await fetch("/api/likes");
            if (res.ok) {
                const data: { likedTweetIds: string[] } = await res.json();
                setLikedIds(data.likedTweetIds);
            }
        }

        loadLikes();
    }, [user]);

    // Logged out? Then nothing is liked, whatever is left in state.

    //  Handling the logged-out state
    const likedTweetIds = user ? likedIds : [];

    //  Updating the local like state
    function setLiked(tweetId: string, liked: boolean) {
        setLikedIds((previous) => {
            const without = previous.filter((id) => id !== tweetId);
            return liked ? [...without, tweetId] : without;
        });
    }

    //  Handling optimistic updates
    async function toggleLike(tweetId: string) {
        const wasLiked = likedTweetIds.includes(tweetId);

        setLiked(tweetId, !wasLiked); // 1. update the UI immediately (optimistic)

        try {
            const res = await fetch(`/api/tweets/${tweetId}/like`, {
                method: "POST",
            });

            if (!res.ok) throw new Error("Like failed");

            const data: { liked: boolean } = await res.json();

            setLiked(tweetId, data.liked); // 2. trust the server's answer
        } catch {
            setLiked(tweetId, wasLiked); // 3. something failed: roll back
        }
    }

    return (
        <LikesContext.Provider value={{ likedTweetIds, toggleLike }}>
            {children}
        </LikesContext.Provider>
    );
}

//  Creating a custom likes hook
export function useLikes(): LikesContextValue {
    const context = useContext(LikesContext);

    if (!context) {
        throw new Error("useLikes must be used inside <LikesProvider>");
    }

    return context;
}