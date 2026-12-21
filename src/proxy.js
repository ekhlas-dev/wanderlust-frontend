import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Optimistic check only: verifies that a session cookie exists.
// Real session verification stays in the server components
// (auth.api.getSession), which check the database.
export function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/myBookings",
    "/my-bookingDetails/:path*",
    "/addTravelPackageForm",
  ],
};
