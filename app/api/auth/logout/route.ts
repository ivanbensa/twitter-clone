// app/api/auth/logout/route.ts

import { clearAuthCookie } from "@/lib/auth";

//  Clearing the authentication cookie
export async function POST() {
    await clearAuthCookie();

    //  Successful response
    return Response.json({
        message: "Logged out"
    });
}