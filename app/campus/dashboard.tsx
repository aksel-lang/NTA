"use client";

import { useState } from "react";

const navigation = [
  "Overblik",
  "Mit studie",
  "Undervisning",
  "Studieplan",
  "Kalender",
  "AI-underviser",
  "Prøver",
  "Karakterer",
  "Bibliotek",
  "Trosjournal",
  "Administration",
  "Indstillinger"
];

const steps = [
  "Indledende bøn og repetition",
  "Bibellæsning",
  "Teologisk undervisning",
  "Personlig refleksion",
  "Faglig prøve",
  "Afsluttende bøn"
];

const modules = [
  "Bibelens fundament",
  "Israels historie",
  "Visdom og poesi",
  "Profeterne",
  "Jesus Kristus og evangelierne",
  "Apostlene og den tidlige kirke",
  "Kristen lære og teologi",
  "Eskatologi og evigheden",
  "Teologisk fordybelse"
];

export default function Campus() {
  const [page, setPage] = useState("Overblik");
  const [step, setStep] = useState(0);

  return (
    <div className="campus">
      <aside className="sidebar">
        <div className="brand">
          <div className="seal">NTA</div>
          <div>
            <strong>Nordisk Teologisk Akademi</strong>
            <small>ACADEMIC CAMPUS</small>
          </div>
        </div>

        <div className="nav-label">STUDIEPORTAL</div>

        <nav aria-label="Hovednavigation">
          {navigation.map((item) => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className={page === item ? "active" : ""}
              aria-current={page === item ? "page" : undefined}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          NTA Campus · v0.1.0
          <br />
          Udviklingsversion
        </div>
      </aside>

      <main>
        <header className="topbar">
          <span>Studieportal / {page}</span>
          <span className="status">Udviklingsmiljø</span>
        </header>

        <div className="content">
          {page === "Overblik" && (
            <>
              <div className="eyebrow">
                STUDIEÅRET 2026–2027
              </div>

              <h1>Velkommen til NTA Campus</h1>

              <p className="muted">
                Årskursus i bibelkundskab og kristen teologi
              </p>

              <div className="stats">
                {[
                  ["Lektioner", "-- / 365"],
                  ["Bibelkapitler", "-- / 1.189"],
                  ["Karaktergennemsnit", "--"],
                  ["Undervisningstid", "--"]
                ].map(([label, value]) => (
                  <article className="stat" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <small>Afventer studieimport</small>
                  </article>
                ))}
              </div>

              <section className="hero">
                <div className="eyebrow">
                  MODUL 1 · LEKTION 2
                </div>

                <h2>Kain, Abel og Noas ark</h2>

                <p>
                  Første Mosebog 4–7 · 45 minutter
                </p>

                <button
                  className="primary"
                  onClick={() => setPage("Undervisning")}
                >
                  Åbn undervisningslokalet
                </button>
              </section>

              <section className="panel">
                <div className="eyebrow">NTA INTELLIGENCE</div>
                <h2>Din personlige AI-underviser</h2>
                <p>
                  Individuel undervisning, faglig feedback
                  og adaptiv repetition.
                </p>
                <span className="pending">
                  AI-integration afventer konfiguration
                </span>
              </section>
            </>
          )}

          {page === "Mit studie" && (
            <>
              <div className="eyebrow">BT-2026/27</div>
              <h1>Min uddannelse</h1>
              <p className="muted">
                365 lektioner · 66 bibelbøger · 1.189 kapitler
              </p>

              <div className="module-list">
                {modules.map((module, index) => (
                  <article className="panel" key={module}>
                    <small className="eyebrow">
                      MODUL {String(index + 1).padStart(2, "0")}
                    </small>
                    <h2>{module}</h2>
                    <span className="pending">
                      {index === 0
                        ? "Introduktionsmodul"
                        : "Planlagt"}
                    </span>
                  </article>
                ))}
              </div>
            </>
          )}

          {page === "Undervisning" && (
            <>
              <div className="eyebrow">BT-M01-L02</div>
              <h1>Kain, Abel og Noas ark</h1>
              <p className="muted">Første Mosebog 4–7</p>

              <div className="lesson-layout">
                <section className="panel">
                  <h3>Undervisningsforløb</h3>

                  {steps.map((name, index) => (
                    <button
                      key={name}
                      className={
                        step === index
                          ? "lesson-step selected"
                          : "lesson-step"
                      }
                      onClick={() => setStep(index)}
                    >
                      {index + 1}. {name}
                    </button>
                  ))}
                </section>

                <section className="panel">
                  <div className="eyebrow">
                    FORHÅNDSVISNING · TRIN {step + 1} AF 6
                  </div>

                  <h2>{steps[step]}</h2>

                  <p>
                    Dette undervisningstrin er klar til
                    integration med NTA Tutor AI.
                  </p>

                  <div className="notice">
                    AI-undervisning og permanent lagring
                    er endnu ikke aktiveret.
                  </div>

                  <div className="actions">
                    <button
                      className="secondary"
                      disabled={step === 0}
                      onClick={() => setStep(step - 1)}
                    >
                      Tilbage
                    </button>

                    <button
                      className="primary"
                      disabled={step === 5}
                      onClick={() => setStep(step + 1)}
                    >
                      Vis næste trin
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}

          {!["Overblik", "Mit studie", "Undervisning"]
            .includes(page) && (
            <>
              <div className="eyebrow">NTA CAMPUS</div>
              <h1>{page}</h1>

              <section className="panel">
                <h2>Under udvikling</h2>
                <p>
                  Dette modul implementeres i en
                  kommende udviklingsrunde.
                </p>
              </section>
            </>
          )}

          <footer className="disclaimer">
            Nordisk Teologisk Akademi er en fiktiv,
            privat og ikke-akkrediteret
            selvstudieinstitution.
          </footer>
        </div>
      </main>
    </div>
  );
}