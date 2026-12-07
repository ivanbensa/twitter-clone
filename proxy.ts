// proxy.ts

import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifyToken } from "@/lib/jwt";

export function proxy(request: NextRequest) {

    //  Reading the authentication cookie
    const token = request.cookies.get(COOKIE_NAME)?.value;

    // Not just "is there a cookie?" but "is it a valid, unexpired token?"

    //  Validating the token and redirecting
    if (!token || !verifyToken(token)) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    //  Allowing the request
    return NextResponse.next();
}

// Only run for these paths. /login must NOT be in here (redirect loop!)

//  Configuring protected routes
export const config = {
    matcher: ["/profile/:path*"],
};