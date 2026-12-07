"use client";

import { type FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TweetCard from "@/components/TweetCard";
import type { Tweet } from "@/types/tweet";

export default function MyTweets() {

    //  Initializing navigation
    const router = useRouter();

    //  Managing component state
    const [text, setText] = useState<string>("");
    const [tweets, setTweets] = useState<Tweet[]>([]);

    //  Fetching tweets on component mount
    useEffect(() => {

        //  Handling form submission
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

        //  Sending the POST request
        const res = await fetch("/api/tweets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ content: text }),
        });

        //  Handling unauthorized users
        if (res.status === 401) {
            router.push("/login");
            return;
        }

        //  Handling API errors
        if (!res.ok) {
            const err: { error: string } = await res.json();
            alert(err.error);
            return;
        }

        //  Updating the local state
        const newTweet: Tweet = await res.json();

        setTweets((prev) => [newTweet, ...prev]);
        setText("");
    }

    return (
        <div>
            <h2>My Tweets</h2>

            {/* Rendering the tweet form */}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What's happening?"
                />

                <button type="submit">Tweet</button>
            </form>

            {/* Rendering the tweet list */}
            <ul>
                {tweets.map((tweet) => (
                    <TweetCard key={tweet._id} tweet={tweet} />
                ))}
            </ul>
        </div>
    );
}