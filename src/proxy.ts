import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";

  // Permanent 308 redirect from www.salmannizam.in to apex canonical https://salmannizam.in
  if (host.toLowerCase().startsWith("www.salmannizam.in")) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "salmannizam.in";
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.svg).*)",
  ],
};
