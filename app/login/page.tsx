import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { login } from "./actions";
import { createClient } from "@/lib/supabase/server";
import {
  isSupabaseConfigured
} from "@/lib/supabase/config";

import "../auth.css";

export const metadata: Metadata = {
  title: "Log ind"
};

const errors: Record<string, string> = {
  configuration:
    "Platformens databaseforbindelse er endnu ikke konfigureret.",

  invalid:
    "Indtast en gyldig e-mailadresse og adgangskode.",

  credentials:
    "Login mislykkedes. Kontrollér dine oplysninger."
};

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();

  if (configured) {
    const supabase = await createClient();

    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (user) {
      redirect("/campus");
    }
  }

  const errorMessage = params.error
    ? errors[params.error]
    : undefined;

  return (
    <main className="auth-layout">
      <section className="auth-brand">
        <div className="auth-brand-content">
          <div className="auth-seal">
            <span>✝</span>
            <strong>NTA</strong>
          </div>

          <div className="auth-kicker">
            NORDIC THEOLOGICAL ACADEMY
          </div>

          <h1>Nordisk Teologisk Akademi</h1>

          <div className="auth-gold-line" />

          <p>
            Bibelkundskab, teologisk fordybelse
            og personlig faglig udvikling.
          </p>

          <blockquote>
            Verbum Domini manet in aeternum.
          </blockquote>

          <small>
            Herrens ord forbliver til evig tid.
          </small>
        </div>

        <div className="auth-brand-footer">
          NTA Campus · Digital Learning Services
        </div>
      </section>

      <section className="auth-main">
        <div className="auth-form-container">
          <div className="eyebrow">
            STUDIEADMINISTRATION
          </div>

          <h2>Velkommen til NTA Campus</h2>

          <p className="muted">
            Log ind med din personlige kursistkonto.
          </p>

          {!configured && (
            <div className="auth-alert" role="status">
              Systemet afventer konfiguration af
              Supabase. Login er midlertidigt
              utilgængeligt.
            </div>
          )}

          {errorMessage && (
            <div className="auth-alert" role="alert">
              {errorMessage}
            </div>
          )}

          <form action={login} className="auth-form">
            <label htmlFor="email">
              E-mailadresse
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="kursist@eksempel.dk"
              required
              maxLength={254}
              disabled={!configured}
            />

            <label htmlFor="password">
              Adgangskode
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={1024}
              disabled={!configured}
            />

            <button
              className="auth-submit"
              type="submit"
              disabled={!configured}
            >
              Log ind på studieportalen
            </button>
          </form>

          <div className="auth-information">
            <strong>Adgang til akademiet</strong>

            <p>
              NTA Campus er en lukket studieportal.
              Adgang kræver en administrativt
              oprettet kursistkonto.
            </p>
          </div>

          <footer className="auth-disclaimer">
            Nordisk Teologisk Akademi er en fiktiv,
            privat og ikke-akkrediteret
            selvstudieinstitution.
          </footer>
        </div>
      </section>
    </main>
  );
}
