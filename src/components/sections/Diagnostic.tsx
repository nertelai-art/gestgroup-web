"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { diagnose, diagnosisStorageKey, summarize } from "@/lib/diagnosis";
import { routes } from "@/lib/routes";

const colors = { gestcost: "#1d74b3", gesthelp: "#6a52e0", gestmentoring: "#b00080" } as const;

/**
 * El diagnòstic: cinc preguntes d'una sola resposta i, al final, per quin servei començaríem. No desa
 * ni envia res: el resultat surt de `diagnose` (src/lib/diagnosis.ts) al navegador. Si l'usuari vol
 * enviar les respostes, es deixen a sessionStorage i el formulari de contacte les posa al missatge.
 */
export function Diagnostic({ locale, t }: { locale: Locale; t: Dictionary }) {
  const d = t.diag;
  const total = d.questions.length;
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // En canviar de pregunta, el focus va al nou titular: si no, es queda en un botó que ja no hi és.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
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
    } catch {
      // Sense sessionStorage (mode privat estricte) el formulari simplement queda buit.
    }
  }

  const done = step >= total;
  const services = done ? diagnose(answers) : [];
  const question = d.questions[step];

  return (
    <div className="diag-card">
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
        <div className="diag-step">
          <h2 ref={heading} tabIndex={-1} className="display text-[clamp(1.7rem,3.6vw,2.75rem)] focus:outline-none">
            {d.result.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate">{services.length ? d.result.text : d.result.fine}</p>
          {services.length ? (
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {services.map((id) => {
                const page = t.servicePages[id];
                return (
                  <li key={id}>
                    <Link href={routes.service(locale, id)} className="diag-service" style={{ "--svc": colors[id] } as React.CSSProperties}>
                      <span className="display text-xl">{page.name}</span>
                      <span className="mt-1 text-white/90">{page.tagline}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href={routes.booking(locale)} className="btn btn-primary">
              {t.nav.cta}
            </Link>
            <Link href={routes.form(locale)} className="btn btn-ghost" onClick={keep}>
              {d.result.send}
            </Link>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setAnswers([]);
                go(0);
              }}
            >
              {d.result.again}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
