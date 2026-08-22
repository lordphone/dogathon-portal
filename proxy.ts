import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/constants";

export function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/portals")) {
    return NextResponse.next();
  }

  if (!request.cookies.get(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/portals/:path*",
};
