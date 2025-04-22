import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Publicly accessible routes (login, register, etc.)
const publicRoutes = [
  "/auth",
  "/n",
  "/_next",
  "/api",
  "/favicon.ico",
  "/public",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow internal requests and public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Check for refresh token in cookies
  const refreshToken = request.cookies.get("refreshToken")?.value;

  // If protected route and no refresh token
  // if (!refreshToken) {
  //     const url = request.nextUrl.clone();
  //     url.pathname = '/auth';
  //     url.searchParams.set('next', pathname);
  //     return NextResponse.redirect(url);
  // }

  // Allow internal requests and public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Check for refresh token in cookies
  const refreshToken = request.cookies.get("refreshToken")?.value;

  // If protected route and no refresh token
  if (!refreshToken) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|static|favicon.ico).*)"],
};
