"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function useFavorite(listingId: string) {
  const supabase = useMemo(() => createClient(), []);

  const [favorite, setFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadFavorite() {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        if (isMounted) {
          setFavorite(false);
          setLoading(false);
        }
        return;
      }

      const { data } = await supabase
        .from("favorites")
        .select("id")
        .eq("listing_id", listingId)
        .eq("user_id", user.id)
        .maybeSingle();

      if (isMounted) {
        setFavorite(Boolean(data));
        setLoading(false);
      }
    }

    void loadFavorite();

    return () => {
      isMounted = false;
    };
  }, [listingId, supabase]);

  async function toggleFavorite() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    if (favorite) {
      await supabase
        .from("favorites")
        .delete()
        .eq("listing_id", listingId)
        .eq("user_id", user.id);

      setFavorite(false);
    } else {
      await supabase
        .from("favorites")
        .insert({
          listing_id: listingId,
          user_id: user.id,
        });

      setFavorite(true);
    }
  }

  return {
    favorite,
    loading,
    toggleFavorite,
  };
}
