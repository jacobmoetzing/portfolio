import { NextResponse } from "next/server";

// Gives unknown addresses the 404 status. Calling notFound() in the page would
// build it in the browser, which loses the saved theme and needs JavaScript.
export function proxy(request) {
  const path = request.nextUrl.pathname;
  if (path === "/" || path === "/de") return NextResponse.next();
  return NextResponse.rewrite(request.nextUrl, { status: 404 });
}

// Leave out Next.js files, robots.txt, sitemap.xml and what is in public/.
// Put further files in public/files/.
export const config = { matcher: "/((?!_next/|files/|robots\\.txt$|sitemap\\.xml$|logo\\.svg$).*)" };
