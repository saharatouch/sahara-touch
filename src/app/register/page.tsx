"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
  const [error, setError] = useState("");

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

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

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-[#FBF7F2] to-white py-12">
        <STContainer>
          <div className="mx-auto max-w-lg rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
            <p className="mt-1 text-sm text-gray-500">
              Join Sahara Touch as a Traveler or Partner
            </p>

            {/* Account Type Toggle */}
            <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-gray-100 p-1.5">
              <button
                type="button"
                onClick={() => setRole(ROLES.CLIENT)}
                className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                  role === ROLES.CLIENT
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                Traveler / Client
              </button>
              <button
                type="button"
                onClick={() => setRole(ROLES.PARTNER)}
                className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                  role === ROLES.PARTNER
                    ? "bg-[#C9956B] text-black shadow-sm"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                Business Partner
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Mohammed Alami"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#C9956B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="tel"
                      placeholder="+212 6XX XXX XXX"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3.5 pr-3.5 pl-10 text-sm outline-none focus:border-[#C9956B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Laayoune"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-3.5 pr-3.5 pl-10 text-sm outline-none focus:border-[#C9956B]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#C9956B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#C9956B]"
                />
              </div>

              {/* Partner Optional Services Multi-Select */}
              {role === ROLES.PARTNER && (
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-gray-700">
                      Services You Provide
                    </label>
                    <span className="text-[10px] text-gray-400 uppercase font-medium">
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
                          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                            isSelected
                              ? "border-[#C9956B] bg-[#C9956B]/10 text-black font-semibold"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Icon
                              size={16}
                              className={
                                isSelected ? "text-[#C9956B]" : "text-gray-400"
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
                <p className="rounded-xl bg-red-50 p-3 text-xs text-red-500">
                  {error}
                </p>
              )}

              <button
                disabled={loading}
                className={`w-full rounded-xl py-4 text-sm font-bold text-white transition-all ${
                  role === ROLES.PARTNER
                    ? "bg-[#C9956B] text-black hover:bg-[#b8855c]"
                    : "bg-black hover:bg-neutral-800"
                }`}
              >
                {loading
                  ? "Creating Account..."
                  : role === ROLES.PARTNER
                  ? "Register as Partner"
                  : "Create Client Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-black hover:underline"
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