"use client";

import { useEffect, useState } from "react";

interface LocalTweet {
    id: number;
    content: string;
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

    async function createTweet() {
        if (!text.trim()) return;

        const res = await fetch("/api/tweets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ content: text }),
        });

        if (res.ok) {
            const newTweet: LocalTweet = await res.json();

            setTweets((prev) => [...prev, newTweet]);
            setText("");
        }
    }

    return (
        <div>
            <h2>My Tweets</h2>

            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What's happening?"
            />

            <button onClick={createTweet}>Tweet</button>

            {tweets.map((tweet) => (
                <div key={tweet.id}>
                    <p>{tweet.content}</p>
                </div>
            ))}
        </div>
    );
}