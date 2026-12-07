// components/TweetCard.tsx

"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLikes } from "@/context/LikesContext";
import type { Tweet } from "@/types/tweet";

//  Receiving tweet props
export default function TweetCard({ tweet }: { tweet: Tweet }) {

    //  Accessing context and navigation
    const { user } = useAuth();
    const { likedTweetIds, toggleLike } = useLikes();
    const router = useRouter();

    //  Checking the current like status
    const liked = likedTweetIds.includes(tweet._id);

    // Everyone else's likes come from the server data, yours comes from Context.
    // That way the number changes the moment you click, before the server answered.

    //  Counting likes from other users
    const othersCount = tweet.likedBy.filter(
        (name) => name !== user?.username
    ).length;

    //  Calculating the total like count
    const likeCount = othersCount + (liked ? 1 : 0);

    //  Handling the like action
    function handleLike() {
        if (!user) {
            router.push("/login"); // friendly UX only. The API checks again!
            return;
        }

        toggleLike(tweet._id);
    }

    return (
        <li>
            <p>{tweet.content}</p>
            <small>@{tweet.author}</small>
            <button onClick={handleLike}>
                {liked ? "❤️" : "♡"} {likeCount}
            </button>
        </li>
    );
}