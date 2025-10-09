import { NextRequest, NextResponse } from "next/server";

const TARGET_HOST = "tricolor.isaacp.dev";
const TARGET_PROTOCOL = "https";
const SOURCE_HOSTS = ["isaacp.dev", "www.isaacp.dev"]; // hosts to redirect away from

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";

  if (
    host === TARGET_HOST ||
    !SOURCE_HOSTS.some((sourceHost) => host === sourceHost)
  ) {
    return NextResponse.next();
  }

  const redirectUrl = new URL(`${TARGET_PROTOCOL}://${TARGET_HOST}`);

  return NextResponse.redirect(redirectUrl, 308);
}

export const config = {
  matcher: "/:path*",
};
