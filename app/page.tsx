"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Tweet {
  id: number;
  user: string;
  content: string;
  timestamp: string;
}

export default function Home() {
  const [tweets, setTweets] = useState<Tweet[]>([]);

  useEffect(() => {
    async function fetchTweets() {
      const res = await fetch("/api/tweets");
      const data: Tweet[] = await res.json();
      setTweets(data);
    }

    fetchTweets();
  }, []);

  return (
      <div>
        <h1>Latest Tweets</h1>
        {tweets.map((tweet) => (
            <div key={tweet.id}>
              <p>
                <Link href={`/tweet/${tweet.id}`}>
                  <strong>{tweet.user}</strong>: {tweet.content}
                </Link>
              </p>
              <small>{tweet.timestamp}</small>
            </div>
        ))}
      </div>
  );
}