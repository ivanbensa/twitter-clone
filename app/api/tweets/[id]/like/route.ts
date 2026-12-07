// app/api/tweets/[id]/like/route.ts

import { isValidObjectId } from "mongoose";
import { getAuthUser } from "@/lib/auth";
import { makeSureDbIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";

//  Defining the route context
type RouteContext = { params: Promise<{ id: string }> };

// POST /api/tweets/<id>/like  →  like the tweet, or unlike it if you already did
export async function POST(_request: Request, { params }: RouteContext) {

    //  Checking user authentication
    const authUser = await getAuthUser();
    if (!authUser) {
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    //  Validating the tweet ID
    const { id } = await params;
    if (!isValidObjectId(id)) {
        return Response.json({ error: "Invalid tweet id" }, { status: 400 });
    }

    //  Database connection
    await makeSureDbIsReady();

    // Is my username already in the likedBy array?

    //  Checking the existing like status
    const alreadyLiked = await Tweet.exists({
        _id: id,
        likedBy: authUser.username,
    });

    // $addToSet adds the name only if it is not there yet, $pull removes it.
    // Like $inc in Milestone 3, the database does the work, so nothing gets lost.

    //  Preparing the database update
    const update = alreadyLiked
        ? { $pull: { likedBy: authUser.username } }
        : { $addToSet: { likedBy: authUser.username } };

    //  Updating the tweet
    const tweet = await Tweet.findByIdAndUpdate(id, update, { new: true });

    //  Handling a missing tweet
    if (!tweet) {
        return Response.json({ error: "Tweet not found" }, { status: 404 });
    }

    //  Returning the updated like status
    return Response.json({ liked: !alreadyLiked });
}