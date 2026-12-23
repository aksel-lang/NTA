import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  isSupabaseConfigured
} from "@/lib/supabase/config";
import { logout } from "@/app/login/actions";
import CampusDashboard from "./dashboard";

export const metadata: Metadata = {
  title: "Min studieportal"
};

export default async function CampusPage() {
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }

  const supabase = await createClient();

  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return (
    <>
      <div
        style={{
          background: "#142338",
          color: "#ffffff",
          padding: "10px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          fontSize: "12px"
        }}
      >
        <span>
          NTA Campus · {user.email ?? "Kursist"}
        </span>

        <form action={logout}>
          <button
            type="submit"
            style={{
              background: "transparent",
              border: "1px solid #b49a60",
              color: "#b49a60",
              borderRadius: "4px",
              padding: "8px 14px"
            }}
          >
            Log ud
          </button>
        </form>
      </div>

      <CampusDashboard />
    </>
  );
}
