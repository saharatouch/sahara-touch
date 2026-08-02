"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase";
import { signOut } from "@/lib/auth";

import { Button } from "@/components/ui/button";

export default function AuthButtons() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await signOut();
    window.location.href = "/";
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">

        <Link href="/login">
          <Button
            variant="ghost"
            className="
              h-10
              rounded-full
              px-5
              text-[13px]
              font-medium
              text-gray-700
              hover:bg-[#F7F4EF]
            "
          >
            Login
          </Button>
        </Link>

        <Link href="/register">
          <Button
            className="
              h-10
              rounded-full
              bg-[#1F1F1F]
              px-5
              text-[13px]
              font-semibold
              text-white
              transition
              hover:bg-black
            "
          >
            Register
          </Button>
        </Link>

      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">

      <Link href="/favorites">
        <Button
          variant="ghost"
          className="h-10 rounded-full px-4"
        >
          Favorites
        </Button>
      </Link>

      <Link href="/bookings">
        <Button
          variant="ghost"
          className="h-10 rounded-full px-4"
        >
          Bookings
        </Button>
      </Link>

      <Link href="/account">
        <Button
          variant="ghost"
          className="h-10 rounded-full px-4"
        >
          Account
        </Button>
      </Link>

      <Button
        onClick={handleLogout}
        className="
          h-10
          rounded-full
          bg-[#1F1F1F]
          px-5
        "
      >
        Logout
      </Button>

    </div>
  );
}