"use server";

import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/auth/server";
import { redirectByRole } from "@/lib/auth/redirect";
import { ROLES, type UserRole } from "@/lib/auth";
import { BLOCKED_ACCOUNT_MESSAGE } from "@/lib/auth/block-check";

interface LoginData {
  email: string;
  password: string;
}

export async function login({ email, password }: LoginData) {
  const supabase = await createServerClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user) {
    throw new Error("تعذر تسجيل الدخول.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("is_blocked")
    .eq("id", data.user.id)
    .single();

  if (!profileError && profile?.is_blocked) {
    await supabase.auth.signOut();
    throw new Error(BLOCKED_ACCOUNT_MESSAGE);
  }

  await redirectByRole();
}

interface RegisterData {
  fullName: string;
  phone?: string;
  city?: string;
  email: string;
  password: string;
  role: UserRole; // 'client' | 'partner'
  partnerServices?: string[];
}

export async function register({
  fullName,
  phone,
  city,
  email,
  password,
  role,
  partnerServices = [],
}: RegisterData) {
  const supabase = await createServerClient();

  // حماية أمنية: منع أي محاولة تسجيل كـ ADMIN من جهة العميل
  const assignedRole: UserRole = role === ROLES.ADMIN ? ROLES.CUSTOMER : role;
  const cleanPhone = phone?.trim() || null;
  const cleanCity = city?.trim() || null;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone: cleanPhone,
        city: cleanCity,
        role: assignedRole,
        partner_services: assignedRole === ROLES.PARTNER ? partnerServices : [],
      },
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user) {
    throw new Error("تعذر إنشاء الحساب.");
  }

  const { error: profileError } = await supabase.from("profiles").upsert({
    id: data.user.id,
    full_name: fullName,
    phone: cleanPhone,
    city: cleanCity,
    role: assignedRole,
    is_blocked: false,
    updated_at: new Date().toISOString(),
  });

  if (profileError) {
    throw new Error(profileError.message);
  }

  if (assignedRole === ROLES.PARTNER) {
    await redirectByRole();
  }

  redirect("/dashboard");
}