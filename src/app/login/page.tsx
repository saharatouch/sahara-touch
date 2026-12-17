"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createBrowserClient } from "@supabase/ssr";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { signIn } from "@/lib/auth/browser";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextPath = searchParams.get("next");
  const targetAfterAuth = nextPath && nextPath.startsWith("/") ? nextPath : "/auth/redirect";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await signIn(email, password);

      router.refresh();
      router.push(targetAfterAuth);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Sign in failed"
      );

      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setGoogleLoading(true);
    setError("");

    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const redirectTo = `${origin}/auth/callback?next=${encodeURIComponent(
        targetAfterAuth
      )}`;

      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          queryParams: {
            prompt: "select_account",
          },
        },
      });

      if (oauthError) {
        setError(oauthError.message || "Google sign in failed");
        setGoogleLoading(false);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Google sign in failed"
      );
      setGoogleLoading(false);
    }
  }

  const isBusy = loading || googleLoading;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FAF8F5] to-white py-10 sm:py-16">
        <STContainer>
          <div className="mx-auto max-w-md rounded-2xl border border-[#ECE7DE] bg-white p-6 shadow-xs sm:rounded-3xl sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
              Sahara Touch
            </p>

            <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1D1A17] sm:text-3xl">
              Welcome Back
            </h1>

            <p className="mt-1.5 text-xs text-[#716A63] sm:text-sm">
              Login to your account
            </p>

            {/* Direct Gmail / Google Login */}
            <div className="mt-6">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isBusy}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3 text-xs font-semibold text-[#1D1A17] transition-all duration-200 hover:border-[#C9956B] hover:bg-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
              >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
                <span>
                  {googleLoading ? "Connecting to Gmail..." : "Continue with Gmail"}
                </span>
              </button>
            </div>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#ECE7DE]" />
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#716A63]">
                or
              </span>
              <div className="h-px flex-1 bg-[#ECE7DE]" />
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input
                type="email"
                required
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#ECE7DE] bg-white p-3.5 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
              />

              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#ECE7DE] bg-white p-3.5 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
              />

              {error && (
                <p className="text-xs font-medium text-red-600 sm:text-sm">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isBusy}
                className="w-full rounded-xl bg-[#1D1A17] py-3.5 text-xs font-semibold text-white transition hover:bg-[#C9956B] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-[#716A63] sm:text-sm">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#1D1A17] transition hover:text-[#C9956B]"
              >
                Create one
              </Link>
            </p>
          </div>
        </STContainer>
      </main>
    </>
  );
}