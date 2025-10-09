import { NextRequest, NextResponse } from "next/server";

const TARGET_HOST = "tricolor.isaacp.dev";
const TARGET_PROTOCOL = "https";

export function middleware(request: NextRequest) {
  const { nextUrl } = request;

  if (nextUrl.hostname === TARGET_HOST) {
    return NextResponse.next();
  }

  if (
    nextUrl.pathname.startsWith("/_next/") ||
    nextUrl.pathname.startsWith("/__next_static/") ||
    nextUrl.pathname === "/favicon.ico" ||
    nextUrl.pathname === "/robots.txt" ||
    nextUrl.pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  const redirectUrl = new URL(
    `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`,
    `${TARGET_PROTOCOL}://${TARGET_HOST}`,
  );

  return NextResponse.redirect(redirectUrl, 308);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_next/data|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
