import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  /*
   * Public routes
   */
  const publicRoutes = [
    "/",
    "/login",
    "/register",
    "/search",
  ];

  const isPublicRoute = publicRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  /*
   * If route is public, continue.
   */
  if (isPublicRoute) {
    return response;
  }

  /*
   * Protected areas
   */
  const isPartnerRoute = pathname.startsWith("/partner");
  const isAdminRoute = pathname.startsWith("/admin");
  const isDashboardRoute =
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/");

  const isProtectedRoute =
    isPartnerRoute ||
    isAdminRoute ||
    isDashboardRoute;

  /*
   * Not protected → continue
   */
  if (!isProtectedRoute) {
    return response;
  }

  /*
   * Not authenticated
   */
  if (!user) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set(
      "next",
      pathname
    );

    return NextResponse.redirect(loginUrl);
  }

  /*
   * Get profile
   */
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  /*
   * No profile
   */
  if (!profile) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  /*
   * Partner routes
   */
  if (isPartnerRoute) {
    if (profile.role !== "partner") {
      return NextResponse.redirect(
        new URL("/", request.url)
      );
    }

    return response;
  }

  /*
   * Admin routes
   */
  if (isAdminRoute) {
    if (profile.role !== "admin") {
      return NextResponse.redirect(
        new URL("/", request.url)
      );
    }

    return response;
  }

  /*
   * Customer dashboard
   */
  if (isDashboardRoute) {
    if (profile.role !== "customer") {
      return NextResponse.redirect(
        new URL("/", request.url)
      );
    }

    return response;
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
