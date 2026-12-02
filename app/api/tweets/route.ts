import { NextResponse } from "next/server";
import fs from "node:fs/promises";

interface LocalTweet {
    id: number;
    content: string;
}

export async function GET() {
    const data = await fs.readFile("./tweets.json", {
        encoding: "utf8",
    });

    const tweets: LocalTweet[] = JSON.parse(data);

    return NextResponse.json(tweets);
}