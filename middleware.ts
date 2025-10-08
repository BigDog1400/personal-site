import { NextRequest, NextResponse } from "next/server";

const TARGET_HOST = "tricolor.isaacp.dev";
const TARGET_PROTOCOL = "https";

export function middleware(request: NextRequest) {
  const { nextUrl } = request;

  if (nextUrl.hostname === TARGET_HOST) {
    return NextResponse.next();
  }

  const redirectedUrl = new URL(
    `${nextUrl.pathname}${nextUrl.search}`,
    `${TARGET_PROTOCOL}://${TARGET_HOST}`,
  );

  return NextResponse.redirect(redirectedUrl, 308);
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
