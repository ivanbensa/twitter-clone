// models/Tweet.ts

import { Schema, model, models, Model } from "mongoose";

export interface ITweet {
    content: string;
    author: string;
    upvotes: number;
    downvotes: number;
    likedBy: string[];
    createdAt: Date;
    updatedAt: Date;
}

const TweetSchema = new Schema<ITweet>(
    {
        content: {
            type: String,
            required: true,
            maxlength: [280, "Tweet cannot be more than 280 characters"],
        },
        author: {
            type: String,
            default: "anonymous",
        },
        upvotes: {
            type: Number,
            default: 0,
        },
        downvotes: {
            type: Number,
            default: 0,
        },
        // NEW: the usernames of everyone who liked this tweet
        likedBy: {
            type: [String],
            default: [],
        },
    },
    { timestamps: true }
);

//  Creating or reusing the tweet model
export const Tweet: Model<ITweet> =
    (models.Tweet as Model<ITweet>) ?? model<ITweet>("Tweet", TweetSchema);