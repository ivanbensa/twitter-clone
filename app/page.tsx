import Link from "next/link";
import TweetCard from "@/components/TweetCard";
import type { TweetsResponse } from "@/types/tweet";
import NoteForm from "@/components/NoteForm";
import MyTweets from "@/components/MyTweets";

async function getTweets(): Promise<TweetsResponse> {
    const res = await fetch("https://dummyjson.com/posts");
    return res.json();
}

export default async function HomePage() {
    const tweets = await getTweets();

    return (
        <main>
            <h1>📝 Latest Tweets</h1>
            <MyTweets />
            <NoteForm />
            {tweets.posts.map((tweet) => (
                <Link key={tweet.id} href={`/tweet/${tweet.id}`}>
                    <TweetCard tweet={tweet} />
                </Link>
            ))}
        </main>
    );
}