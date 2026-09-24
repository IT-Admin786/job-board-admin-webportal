import { NextRequest, NextResponse } from "next/server";

import { PATHS } from "@/lib/constants";

const AUTH_COOKIE_NAME = "Authentication";
const PUBLIC_PATHS: string[] = [PATHS.STAFF_AUTH.SIGN_IN, "/sign-up"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = Boolean(request.cookies.get(AUTH_COOKIE_NAME)?.value);
  const isPublicPath = PUBLIC_PATHS.includes(pathname);

  if (!isAuthenticated && !isPublicPath) {
    const signInUrl = new URL(PATHS.STAFF_AUTH.SIGN_IN, request.url);

    return NextResponse.redirect(signInUrl);
  }

  if (isAuthenticated && isPublicPath) {
    const homeUrl = new URL(PATHS.HOME, request.url);

    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
