"use client";

import { useEffect, useState } from "react";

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

            setTweets((prev) => [newTweet, ...prev]);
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
                <div key={tweet._id}>
                    <p>{tweet.content}</p>

                    <p>
                        {tweet.upvotes} upvotes, {tweet.downvotes} downvotes
                    </p>
                </div>
            ))}
        </div>
    );
}