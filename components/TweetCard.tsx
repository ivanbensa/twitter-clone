// components/TweetCard.tsx

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useLikes } from "@/context/LikesContext";
import type { Tweet } from "@/types/tweet";

//  Receiving tweet props
export default function TweetCard({tweet, onDelete,}: {
    tweet: Tweet;
    onDelete: (tweetId: string) => Promise<void>; })
{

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
        <li className="space-y-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md">

            <p className="break-words whitespace-pre-wrap text-base leading-relaxed text-slate-800">
                {tweet.content}
            </p>

            <small className="block text-sm font-semibold text-blue-600">
                @{tweet.author}
            </small>

            <button
                onClick={handleLike}
                className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition ${
                    liked
                        ? "bg-red-50 text-red-500 hover:bg-red-100"
                        : "bg-slate-50 text-slate-500 hover:bg-red-50 hover:text-red-500"
                }`}
            >
                {liked ? "❤️" : "♡"} {likeCount}
            </button>

            {/* Delete button visible only to the tweet owner */}
            {user?.username === tweet.author && (
                <button
                    type="button"
                    onClick={() => onDelete(tweet._id)}
                    className="ml-3 cursor-pointer rounded-lg px-3 py-2 text-sm text-red-500 transition hover:bg-red-50"
                >
                    🗑️ Delete
                </button>
            )}
        </li>
    );
}