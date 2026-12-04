"use client";

import { type FormEvent, useEffect, useState } from "react";

interface LocalTweet {
    _id: string;
    content: string;
    author: string;
    upvotes: number;
    downvotes: number;
}

export default function MyTweets() {
    const [text, setText] = useState<string>("");
    const [tweets, setTweets] = useState<LocalTweet[]>([]);

    useEffect(() => {
        async function fetchTweets() {
            const res = await fetch("/api/tweets");
            const data: LocalTweet[] = await res.json();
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

        if (!res.ok) {
            const err: { error: string } = await res.json();
            alert(err.error);
            return;
        }

        const newTweet: LocalTweet = await res.json();

        setTweets((prev) => [newTweet, ...prev]);
        setText("");
    }

    async function handleVote(id: string, type: "up" | "down") {
        const res = await fetch(`/api/tweets/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ type }),
        });

        if (!res.ok) return;

        const updatedTweet: LocalTweet = await res.json();

        setTweets((prev) =>
            prev.map((t) =>
                t._id === updatedTweet._id ? updatedTweet : t
            )
        );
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

            {tweets.map((tweet) => (
                <div key={tweet._id}>
                    <p>{tweet.content}</p>

                    <button onClick={() => handleVote(tweet._id, "up")}>
                        👍 {tweet.upvotes}
                    </button>

                    <button onClick={() => handleVote(tweet._id, "down")}>
                        👎 {tweet.downvotes}
                    </button>
                </div>
            ))}
        </div>
    );
}