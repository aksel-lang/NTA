"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  isSupabaseConfigured
} from "@/lib/supabase/config";

export async function login(formData: FormData) {
  if (!isSupabaseConfigured()) {
    redirect("/login?error=configuration");
  }

  const email = String(
    formData.get("email") ?? ""
  ).trim();

  const password = String(
    formData.get("password") ?? ""
  );

  if (
    !email ||
    !email.includes("@") ||
    email.length > 254 ||
    !password ||
    password.length > 1024
  ) {
    redirect("/login?error=invalid");
  }

  const supabase = await createClient();

  const { error } =
    await supabase.auth.signInWithPassword({
      email,
      password
    });

  if (error) {
    redirect("/login?error=credentials");
  }

  redirect("/campus");
}

export async function logout() {
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    redirect("/campus?error=logout");
  }

  redirect("/login");
}
