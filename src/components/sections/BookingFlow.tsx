"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ServiceMark } from "@/components/layout/ServiceMark";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  bookingTopics,
  bookingWeeks,
  detailErrors,
  diagnosisBookingKey,
  isPast,
  isoDate,
  slotsFor,
  toggleTopic,
  unpackDiagnosis,
  workWeek,
  type BookingDetails,
  type BookingTopic,
} from "@/lib/booking";

const colors: Record<BookingTopic, string> = { gestcost: "#1d74b3", gesthelp: "#6a52e0", gestmentoring: "#b00080", unknown: "#5b6472" };

const never = () => () => {};
const readToday = () => isoDate(new Date());
function readDiagnosis() {
  try {
    return sessionStorage.getItem(diagnosisBookingKey);
  } catch {
    return null;
  }
}

/**
 * La reserva amb el nostre disseny, en quatre passos: tema (un servei o més), dia i hora, dades i confirmació. **És una
 * simulació** (src/lib/booking.ts): les hores són inventades i en acabar no es reserva ni s'envia res,
 * i ho diu a dalt i al final. Serveix perquè Gestgroup vegi com quedarà quan ens passin l'accés al seu
 * Microsoft Bookings. Qui ve del diagnòstic arriba amb el tema triat i les seves respostes a la cita.
 */
export function BookingFlow({ locale, t }: { locale: Locale; t: Dictionary }) {
  const f = t.contact.booking.flow;
  const form = t.contact.form;
  // El dia d'avui i el diagnòstic només existeixen al navegador: al servidor, res.
  const today = useSyncExternalStore(never, readToday, () => null);
  const diagnosis = unpackDiagnosis(useSyncExternalStore(never, readDiagnosis, () => null));

  const [step, setStep] = useState(0);
  // Sense tocar res (null), els temes són els que ha recomanat el diagnòstic.
  const [picked, setPicked] = useState<BookingTopic[] | null>(null);
  const [week, setWeek] = useState(0);
  const [date, setDate] = useState<string | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const [details, setDetails] = useState<BookingDetails>({ name: "", company: "", email: "" });
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const topics: BookingTopic[] = picked ?? diagnosis?.topics ?? [];
  const topicName = (id: BookingTopic) => (id === "unknown" ? form.serviceUnknown : t.servicePages[id].name);
  const days = today ? workWeek(today, week) : [];
  const dayLabel = (value: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));

  // En canviar de pas, el focus va al nou titular i la targeta torna a la vista si ha quedat tallada.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const box = card.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      card.current?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    }
  }, [step]);

  function go(next: number) {
    moved.current = true;
    setError("");
    setStep(next);
  }

  function forward() {
    if (step === 0 && topics.length === 0) return setError(f.errors.topic);
    if (step === 1 && (!date || !hour)) return setError(f.errors.slot);
    if (step === 2 && detailErrors(details).length) return setError(f.errors.details);
    go(step + 1);
  }

  function restart() {
    setPicked(null);
    setWeek(0);
    setDate(null);
    setHour(null);
    setDetails({ name: "", company: "", email: "" });
    go(0);
  }

  const invalid = step === 2 && error ? detailErrors(details) : [];
  const fields = [
    { key: "name", label: form.name, type: "text", autoComplete: "name" },
    { key: "company", label: form.company, type: "text", autoComplete: "organization" },
    { key: "email", label: form.email, type: "email", autoComplete: "email" },
  ] as const;

  return (
    <div ref={card} className="book-card reveal">
      <div className="book-top">
        <ol className="book-steps">
          {f.steps.map((name, i) => (
            <li key={name} className="book-step" data-state={i < step ? "done" : i === step ? "now" : "next"} aria-current={i === step ? "step" : undefined}>
              <span aria-hidden className="book-step-num num">
                {i + 1}
              </span>
              <span className="book-step-name">{name}</span>
            </li>
          ))}
        </ol>
        <span className="book-demo">{f.demo}</span>
      </div>

      <div key={step} className="book-body">
        {step === 0 ? (
          <>
            <h2 ref={heading} tabIndex={-1} className="display text-[clamp(1.5rem,3vw,2.2rem)] focus:outline-none">
              {f.topicTitle}
            </h2>
            <p className="mt-2 text-lg text-slate">{f.topicText}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {bookingTopics.map((id) => (
                <li key={id}>
                  <button type="button" className="book-topic" aria-pressed={topics.includes(id)} style={{ "--svc": colors[id] } as React.CSSProperties} onClick={() => (setPicked(toggleTopic(topics, id)), setError(""))}>
                    <span aria-hidden className="svc-choice-mark">
                      {id === "unknown" ? <span className="display text-sm">?</span> : <ServiceMark id={id} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block">{topicName(id)}</span>
                      {id !== "unknown" && diagnosis?.topics.includes(id) ? <span className="book-hint block">{f.fromDiagnosis}</span> : null}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {step === 1 ? (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 ref={heading} tabIndex={-1} className="display text-[clamp(1.5rem,3vw,2.2rem)] focus:outline-none">
                  {f.dayTitle}
                </h2>
                <p className="mt-2 text-lg text-slate">
                  <span className="inline-block first-letter:uppercase">{days[0] ? dayLabel(days[0], { month: "long", year: "numeric" }) : ""}</span> · {f.dayText}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="book-nav" aria-label={f.prevWeek} disabled={week === 0} onClick={() => setWeek(week - 1)}>
                  <svg viewBox="0 0 20 20" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m12 5-5 5 5 5" />
                  </svg>
                </button>
                <button type="button" className="book-nav" aria-label={f.nextWeek} disabled={week >= bookingWeeks - 1} onClick={() => setWeek(week + 1)}>
                  <svg viewBox="0 0 20 20" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m8 5 5 5-5 5" />
                  </svg>
                </button>
              </div>
            </div>
            <ul className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
              {days.map((value) => (
                <li key={value}>
                  <button
                    type="button"
                    className="book-day"
                    aria-pressed={date === value}
                    disabled={!today || isPast(today, value)}
                    onClick={() => (setDate(value), setHour(null), setError(""))}
                  >
                    <span className="book-day-name">{dayLabel(value, { weekday: "short" })}</span>
                    <span className="display num text-2xl sm:text-3xl">{dayLabel(value, { day: "numeric" })}</span>
                  </button>
                </li>
              ))}
            </ul>
            {date ? (
              <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
                {slotsFor(date).map((value) => (
                  <li key={value}>
                    <button type="button" className="book-slot num" aria-pressed={hour === value} onClick={() => (setHour(value), setError(""))}>
                      {value}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-slate">{f.pickDay}</p>
            )}
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h2 ref={heading} tabIndex={-1} className="display text-[clamp(1.5rem,3vw,2.2rem)] focus:outline-none">
              {f.detailsTitle}
            </h2>
            <p className="mt-2 text-lg text-slate">{f.detailsText}</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field.key} className={`grid gap-1.5 font-semibold ${field.key === "email" ? "sm:col-span-2" : ""}`}>
                  {field.label}
                  <input
                    type={field.type}
                    autoComplete={field.autoComplete}
                    className="field px-4 py-3 font-normal"
                    value={details[field.key]}
                    aria-invalid={invalid.includes(field.key) || undefined}
                    onChange={(event) => (setDetails({ ...details, [field.key]: event.target.value }), setError(""))}
                  />
                </label>
              ))}
            </div>
            {diagnosis ? <Answers title={f.diagTitle} lines={diagnosis.lines} className="mt-7" /> : null}
          </>
        ) : null}

        {step === 3 && topics.length && date && hour ? (
          <>
            <div className="flex items-start gap-4">
              <span aria-hidden className="check mt-1.5 max-sm:hidden">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              </span>
              <div>
                <h2 ref={heading} tabIndex={-1} className="display text-[clamp(1.5rem,3vw,2.2rem)] focus:outline-none">
                  {f.doneTitle}
                </h2>
                <p className="mt-2 text-lg font-semibold">
                  <span className="inline-block first-letter:uppercase">{dayLabel(date, { weekday: "long", day: "numeric", month: "long" })}</span> · <span className="num">{hour}</span> · {topics.map(topicName).join(", ")}
                </p>
                <p className="text-slate">
                  {details.name} · {details.company} · {details.email}
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-5">
              <div>
                <p className="eyebrow text-slate">{f.nextTitle}</p>
                <ol className="mt-3 grid gap-2">
                  {f.nextSteps.map((line, i) => (
                    <li key={line} className="flex items-start gap-3">
                      <span aria-hidden className="book-step-num num mt-0.5" data-on>
                        {i + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ol>
              </div>
              {diagnosis ? <Answers title={f.diagTitle} lines={diagnosis.lines} /> : null}
            </div>
            <div className="book-note mt-5">
              <p>{f.demoNote}</p>
              <p className="flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn btn-primary num">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-ghost">
                  {site.email}
                </a>
              </p>
            </div>
          </>
        ) : null}
      </div>

      <p className="book-error" role="alert">
        {error}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {step === 3 ? (
          <button type="button" className="btn btn-ghost" onClick={restart}>
            {f.again}
          </button>
        ) : (
          <>
            <button type="button" className="btn btn-ghost" onClick={() => go(step - 1)} style={{ visibility: step === 0 ? "hidden" : "visible" }}>
              {f.back}
            </button>
            <button type="button" className="btn btn-primary" onClick={forward}>
              {step === 2 ? f.submit : f.next}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** Les respostes del diagnòstic que viatgen amb la cita. */
function Answers({ title, lines, className = "" }: { title: string; lines: string[]; className?: string }) {
  return (
    <div className={`book-answers ${className}`}>
      <p className="font-semibold">{title}</p>
      <ul className="mt-2 grid gap-1 text-slate">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}
