"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
          <Button size="sm" variant="outline">
            Login
          </Button>
        </Link>

        <Link href="/register">
          <Button size="sm">
            Register
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/favorites">
        <Button size="sm" variant="ghost">
          ❤️ Favorites
        </Button>
      </Link>

      <Link href="/bookings">
        <Button size="sm" variant="ghost">
          📅 Bookings
        </Button>
      </Link>

      <Link href="/account">
        <Button size="sm" variant="ghost">
          👤 Account
        </Button>
      </Link>

      <Button size="sm" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}