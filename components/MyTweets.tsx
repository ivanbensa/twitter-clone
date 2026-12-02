"use client";

import { useState } from "react";

export default function MyTweets() {
    const [text, setText] = useState<string>("");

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
        </div>
    );
}