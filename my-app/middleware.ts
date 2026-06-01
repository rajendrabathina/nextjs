import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isLoggedIn = false;

  if (isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

// Specify which paths this middleware should run on
export const config = {
  matcher: "/protected/:path*",
};
