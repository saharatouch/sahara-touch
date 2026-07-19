import { NextResponse } from "next/server";

export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/account/:path*",
    "/bookings/:path*",
    "/favorites/:path*",
    "/dashboard/:path*",
  ],
};
