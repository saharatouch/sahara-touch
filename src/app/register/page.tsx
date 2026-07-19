"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { signUp } from "@/lib/auth";
import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await signUp(email, password);
      alert("Account created successfully. Please check your email.");
      router.push("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-16">
        <STContainer>

          <div className="mx-auto max-w-md rounded-3xl border bg-white p-8 shadow-sm">

            <h1 className="text-3xl font-bold">
              Create Account
            </h1>

            <p className="mt-2 text-gray-500">
              Join Sahara Touch
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
              />

              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
              />

              <input
                type="password"
                placeholder="Password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
              />

              {error && (
                <p className="text-red-500">
                  {error}
                </p>
              )}

              <button
                disabled={loading}
                className="w-full rounded-xl bg-black py-4 font-semibold text-white hover:bg-neutral-800"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>

            </form>

            <p className="mt-6 text-center text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-black"
              >
                Login
              </Link>
            </p>

          </div>

        </STContainer>
      </main>
    </>
  );
}