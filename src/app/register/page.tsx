"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createBrowserClient } from "@supabase/ssr";
import { register } from "@/actions/auth";
import { ROLES, type UserRole } from "@/lib/auth";
import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";
import { Building2, Car, Tent, Compass, Check, Phone, MapPin } from "lucide-react";

const PARTNER_SERVICES = [
  { id: "apartments", label: "Apartments & Stays", icon: Building2 },
  { id: "cars", label: "Car Rental", icon: Car },
  { id: "camps", label: "Desert Camps", icon: Tent },
  { id: "experiences", label: "Experiences & Tours", icon: Compass },
];

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<UserRole>(ROLES.CLIENT);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  async function handleGoogleSignup() {
    setGoogleLoading(true);
    setError("");

    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const nextTarget =
        role === ROLES.PARTNER
          ? `/auth/redirect?role=${encodeURIComponent(role)}`
          : "/auth/redirect";
      const redirectTo = `${origin}/auth/callback?next=${encodeURIComponent(
        nextTarget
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
        setError(oauthError.message || "Google sign up failed");
        setGoogleLoading(false);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Google sign up failed"
      );
      setGoogleLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await register({
        fullName: name,
        phone: phone.trim(),
        city: city.trim(),
        email,
        password,
        role,
        partnerServices: role === ROLES.PARTNER ? selectedServices : [],
      });

      alert("Account created successfully!");
      router.push(role === ROLES.PARTNER ? "/partner/dashboard" : "/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
      setLoading(false);
    }
  }

  const isBusy = loading || googleLoading;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FAF8F5] to-white py-10 sm:py-12">
        <STContainer>
          <div className="mx-auto max-w-lg rounded-2xl border border-[#ECE7DE] bg-white p-6 shadow-xs sm:rounded-3xl sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9956B]">
              Sahara Touch
            </p>
            <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1D1A17] sm:text-3xl">
              Create Account
            </h1>
            <p className="mt-1 text-xs text-[#716A63] sm:text-sm">
              Join Sahara Touch as a Traveler or Partner
            </p>

            {/* Account Type Toggle */}
            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F5EFE8] p-1.5">
              <button
                type="button"
                onClick={() => setRole(ROLES.CLIENT)}
                className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                  role === ROLES.CLIENT
                    ? "bg-white text-[#1D1A17] shadow-2xs"
                    : "text-[#716A63] hover:text-[#1D1A17]"
                }`}
              >
                Traveler / Client
              </button>
              <button
                type="button"
                onClick={() => setRole(ROLES.PARTNER)}
                className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                  role === ROLES.PARTNER
                    ? "bg-[#C9956B] text-[#1D1A17] shadow-2xs"
                    : "text-[#716A63] hover:text-[#1D1A17]"
                }`}
              >
                Business Partner
              </button>
            </div>

            {/* Direct Gmail / Google Sign Up */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleGoogleSignup}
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

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#1D1A17]">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Mohammed Alami"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#ECE7DE] p-3.5 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#1D1A17]">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={15}
                      className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#716A63]"
                    />
                    <input
                      type="tel"
                      placeholder="+212 6XX XXX XXX"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#ECE7DE] py-3.5 pr-3.5 pl-10 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[#1D1A17]">
                    City
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="absolute top-1/2 left-3.5 -translate-y-1/2 text-[#716A63]"
                    />
                    <input
                      type="text"
                      placeholder="Laayoune"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-[#ECE7DE] py-3.5 pr-3.5 pl-10 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#1D1A17]">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#ECE7DE] p-3.5 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#1D1A17]">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-[#ECE7DE] p-3.5 text-sm text-[#1D1A17] outline-none transition focus:border-[#C9956B]"
                />
              </div>

              {/* Partner Optional Services Multi-Select */}
              {role === ROLES.PARTNER && (
                <div className="pt-2">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#1D1A17]">
                      Services You Provide
                    </label>
                    <span className="text-[10px] font-medium uppercase text-[#716A63]">
                      Optional
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {PARTNER_SERVICES.map((service) => {
                      const Icon = service.icon;
                      const isSelected = selectedServices.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.id)}
                          className={`flex items-center justify-between rounded-xl border p-3 text-left transition-all ${
                            isSelected
                              ? "border-[#C9956B] bg-[#C9956B]/10 font-semibold text-[#1D1A17]"
                              : "border-[#ECE7DE] text-[#716A63] hover:border-[#C9956B]/50"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Icon
                              size={16}
                              className={
                                isSelected ? "text-[#C9956B]" : "text-[#716A63]"
                              }
                            />
                            <span className="text-xs">{service.label}</span>
                          </div>
                          {isSelected && (
                            <Check size={14} className="text-[#C9956B]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {error && (
                <p className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isBusy}
                className={`w-full rounded-xl py-4 text-xs font-bold transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${
                  role === ROLES.PARTNER
                    ? "bg-[#C9956B] text-[#1D1A17] hover:bg-[#b8855c]"
                    : "bg-[#1D1A17] text-white hover:bg-[#C9956B]"
                }`}
              >
                {loading
                  ? "Creating Account..."
                  : role === ROLES.PARTNER
                  ? "Register as Partner"
                  : "Create Client Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-[#716A63] sm:text-sm">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#1D1A17] hover:text-[#C9956B] hover:underline"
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