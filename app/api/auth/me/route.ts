// app/api/auth/me/route.ts

import { getAuthUser } from "@/lib/auth";

// "Who am I?" The client asks this once when the app loads.
// Not logged in is a normal answer here, so it is 200 with user: null.

//  Getting the authenticated user
export async function GET() {
    const authUser = await getAuthUser();

    //  Returning the authentication status
    return Response.json({
        user: authUser ? { username: authUser.username } : null,
    });
}