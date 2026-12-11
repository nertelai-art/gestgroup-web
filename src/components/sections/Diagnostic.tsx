"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { ServiceMark } from "@/components/layout/ServiceMark";
import { diagnose, diagnosisStorageKey, reasons, summarize } from "@/lib/diagnosis";
import { diagnosisBookingKey, packDiagnosis } from "@/lib/booking";
import { routes } from "@/lib/routes";

const colors = { gestcost: "#1d74b3", gesthelp: "#6a52e0", gestmentoring: "#b00080" } as const;

/**
 * El diagnòstic: cinc preguntes d'una sola resposta i, al final, per quin servei començaríem. No desa
 * ni envia res: el resultat surt de `diagnose` (src/lib/diagnosis.ts) al navegador. Si l'usuari vol
 * enviar les respostes o reservar, es deixen a sessionStorage: el formulari de contacte les posa al
 * missatge i la reserva (`BookingFlow`) les porta a la cita, amb el tema ja triat.
 */
export function Diagnostic({ locale, t }: { locale: Locale; t: Dictionary }) {
  const d = t.diag;
  const total = d.questions.length;
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // En canviar de pregunta, el focus va al nou titular: si no, es queda en un botó que ja no hi és.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    // I la targeta torna a dalt de la finestra: el resultat és més alt que una pregunta i quedava tallat.
    const box = card.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      card.current?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    }
  }, [step]);

  function go(next: number) {
    moved.current = true;
    setStep(next);
  }

  function choose(option: number) {
    setAnswers((current) => [...current.slice(0, step), option, ...current.slice(step + 1)]);
    go(step + 1);
  }

  function keep() {
    try {
      sessionStorage.setItem(diagnosisStorageKey, summarize(d.result.summary, d.questions, answers));
      // I per a la reserva: els serveis recomanats (el tema amb què s'hi arriba) i les respostes.
      const lines = d.questions.flatMap((question, i) => {
        const option = question.options[answers[i] ?? -1];
        return option ? [`${question.q} ${option}`] : [];
      });
      sessionStorage.setItem(diagnosisBookingKey, packDiagnosis(diagnose(answers), lines));
    } catch {
      // Sense sessionStorage (mode privat estricte) el formulari simplement queda buit.
    }
  }

  const done = step >= total;
  const services = done ? diagnose(answers) : [];
  const question = d.questions[step];

  return (
    <div ref={card} className="diag-card">
      <div className="diag-bar" aria-hidden>
        <span style={{ transform: `scaleX(${Math.min(step, total) / total})` }} />
      </div>

      {question ? (
        <div key={step} className="diag-step">
          <p className="eyebrow text-sky-light" aria-live="polite">
            {d.progress.replace("{n}", String(step + 1)).replace("{total}", String(total))}
          </p>
          <h2 ref={heading} tabIndex={-1} className="display mt-3 text-[clamp(1.5rem,3.2vw,2.4rem)] focus:outline-none">
            {question.q}
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {question.options.map((option, i) => (
              <li key={option}>
                <button type="button" className="diag-option" aria-pressed={answers[step] === i} onClick={() => choose(i)}>
                  <span aria-hidden className="diag-dot" />
                  {option}
                </button>
              </li>
            ))}
          </ul>
          {step > 0 ? (
            <button type="button" className="btn btn-ghost mt-8" onClick={() => go(step - 1)}>
              {d.back}
            </button>
          ) : null}
        </div>
      ) : (
        <div className={`diag-step ${services.length ? "diag-done" : ""}`}>
          <div className="diag-done-head flex items-start gap-4">
            <span aria-hidden className="check mt-1.5 max-sm:hidden">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3.5 8.5 3 3 6-7" />
              </svg>
            </span>
            <div>
              <h2 ref={heading} tabIndex={-1} className="display text-[clamp(1.7rem,3.6vw,2.75rem)] focus:outline-none">
                {d.result.title}
              </h2>
              <p className="mt-3 max-w-2xl text-lg text-slate">{services.length ? d.result.text : d.result.fine}</p>
            </div>
          </div>
          {services.length ? (
            <ul className="diag-done-list grid gap-4">
              {services.map((id, i) => {
                const page = t.servicePages[id];
                return (
                  <li key={id} className="diag-row" style={{ "--i": i } as React.CSSProperties}>
                    <Link href={routes.service(locale, id)} className="diag-result" style={{ "--svc": colors[id] } as React.CSSProperties}>
                      <span className="diag-result-mark">
                        <ServiceMark id={id} />
                      </span>
                      <span className="min-w-0">
                        <span className="diag-result-name display block text-2xl">{page.name}</span>
                        <span className="diag-result-tag block font-semibold">{page.tagline}</span>
                        <span className="mt-2 block text-slate">{page.cardText}</span>
                        {/* Per què surt: les respostes de l'usuari que l'han fet sortir, tal com les va triar. */}
                        <span className="mt-3 flex flex-wrap gap-2">
                          {reasons(answers, id).map((q) => (
                            <span key={q} className="diag-chip">
                              {d.questions[q]?.options[answers[q] ?? -1]}
                            </span>
                          ))}
                        </span>
                      </span>
                      <span className="diag-result-link">{page.cardLink}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <div className="closing-panel diag-cta">
            <p className="display relative max-w-xl text-[clamp(1.35rem,2.6vw,2rem)]">{t.start.title}</p>
            <div className="relative flex flex-wrap items-center gap-3">
              <Link href={routes.booking(locale)} className="btn btn-light" onClick={keep}>
                {t.nav.cta}
              </Link>
              <Link href={routes.form(locale)} className="btn btn-ghost" onClick={keep}>
                {d.result.send}
              </Link>
            </div>
          </div>
          <button
            type="button"
            className="diag-again"
            onClick={() => {
              setAnswers([]);
              go(0);
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10a6 6 0 1 0 2-4.500M4 3.500v3h3" />
            </svg>
            {d.result.again}
          </button>
        </div>
      )}
    </div>
  );
}
