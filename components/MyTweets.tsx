"use client";

import { type FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TweetCard from "@/components/TweetCard";
import type { Tweet } from "@/types/tweet";

export default function MyTweets() {
    const router = useRouter();

    const [text, setText] = useState<string>("");
    const [tweets, setTweets] = useState<Tweet[]>([]);

    useEffect(() => {
        async function fetchTweets() {
            const res = await fetch("/api/tweets");
            const data: Tweet[] = await res.json();

            setTweets(data);
        }

        fetchTweets();
    }, []);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!text.trim()) return;

        const res = await fetch("/api/tweets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ content: text }),
        });

        if (res.status === 401) {
            router.push("/login");
            return;
        }

        if (!res.ok) {
            const err: { error: string } = await res.json();
            alert(err.error);
            return;
        }

        const newTweet: Tweet = await res.json();

        setTweets((prev) => [newTweet, ...prev]);
        setText("");
    }

    return (
        <div>
            <h2>My Tweets</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What's happening?"
                />

                <button type="submit">Tweet</button>
            </form>

            <ul>
                {tweets.map((tweet) => (
                    <TweetCard key={tweet._id} tweet={tweet} />
                ))}
            </ul>
        </div>
    );
}