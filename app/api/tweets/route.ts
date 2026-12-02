import { NextResponse, type NextRequest } from "next/server";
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

export async function POST(request: NextRequest) {
    const body: { content: string } = await request.json();

    const data = await fs.readFile("./tweets.json", {
        encoding: "utf8",
    });

    const tweets: LocalTweet[] = JSON.parse(data);

    const newTweet: LocalTweet = {
        id: Date.now(),
        content: body.content,
    };

    tweets.push(newTweet);

    await fs.writeFile("./tweets.json", JSON.stringify(tweets, null, 2), {
        encoding: "utf8",
    });

    return NextResponse.json(newTweet, { status: 201 });
}