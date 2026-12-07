// app/api/tweets/route.ts

import { getAuthUser } from "@/lib/auth";
import { makeSureDbIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";

// GET /api/tweets  →  public, exactly as in Milestone 3
export async function GET() {

    //  Database connection
    await makeSureDbIsReady();
    try {

        //  Fetching and sorting tweets
        const tweets = await Tweet.find({}).sort({ createdAt: -1 });

        //  Returning tweets
        return Response.json(tweets);

        //  Handling fetching errors
    } catch (error) {
        return Response.json({ error: "Error fetching tweets" }, { status: 500 });
    }
}

// POST /api/tweets  →  now requires a login
export async function POST(request: Request) {

    //  Checking user authentication
    const authUser = await getAuthUser();
    if (!authUser) {
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    //  Database connection
    await makeSureDbIsReady();

    //  Receiving tweet content
    const body: { content?: string } = await request.json();
    try {

        //  Creating a new tweet
        const tweet = await Tweet.create({
            content: body.content,
            // The author comes from the verified token, NOT from the request body.
            author: authUser.username,
        });

        //  Successful response
        return Response.json(tweet, { status: 201 });

        //  Handling creation errors
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Error creating tweet";
        return Response.json({ error: message }, { status: 400 });
    }
}