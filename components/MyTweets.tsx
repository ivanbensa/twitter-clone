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

        async function fetchTweets() {
            const res = await fetch("/api/tweets");
            const data: Tweet[] = await res.json();

            setTweets(data);
        }

        fetchTweets();
    }, []);

    //  Handling form submission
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

    //  Deleting a tweet
    async function handleDelete(tweetId: string) {
        if (!confirm("Are you sure you want to delete this tweet?")) return;

        try {
            const res = await fetch(`/api/tweets/${tweetId}`, {
                method: "DELETE",
            });

            if (res.ok) {
                setTweets((prev) =>
                    prev.filter((tweet) => tweet._id !== tweetId)
                );
            } else {
                alert("Could not delete tweet");
            }
        } catch {
            alert("Could not delete tweet");
        }
    }

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800">
                My Tweets
            </h2>

            {/* Rendering the tweet form */}
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"
            >
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What's happening?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />

                <button
                    type="submit"
                    className="cursor-pointer self-end rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                    Tweet
                </button>
            </form>

            {/* Rendering the tweet list */}
            <ul className="space-y-4">
                {tweets.map((tweet) => (
                    <TweetCard
                        key={tweet._id}
                        tweet={tweet}
                        onDelete={handleDelete}
                    />
                ))}
            </ul>
        </div>
    );
}