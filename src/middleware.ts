import { NextResponse, type NextRequest } from "next/server";

function isAdminHost(host: string) {
  const hostname = host.split(":")[0].toLowerCase();
  return hostname.startsWith("admin.");
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const { pathname } = request.nextUrl;

  if (isAdminHost(host)) {
    const passThrough =
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/images") ||
      pathname.startsWith("/uploads") ||
      pathname === "/favicon.png" ||
      pathname === "/favicon.ico";

    if (!passThrough && !pathname.startsWith("/admin")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname === "/" ? "/admin" : `/admin${pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  const isPublic =
    pathname === "/admin/login" ||
    pathname.startsWith("/api/admin/auth/login") ||
    pathname === "/api/admin/auth/logout";

  if (isPublic) {
    return NextResponse.next();
  }

  const session = request.cookies.get("laptops786_admin_session")?.value;
  if (!session) {
    if (isAdminApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = "";
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/((?!_next/static|_next/image).*)"],
};
