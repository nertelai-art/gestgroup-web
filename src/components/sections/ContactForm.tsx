"use client";

import { serviceColors } from "@/lib/service-colors";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { ServiceMark } from "@/components/layout/ServiceMark";
import { diagnosisStorageKey } from "@/lib/diagnosis";
import { serviceChoices, TRAP_FIELD, validateContact, wasDelivered, type ContactErrors, type ContactField, type ContactInput, type ServiceChoice } from "@/lib/contact";
import { toggleTopic } from "@/lib/booking";

type Status = "idle" | "sending" | "sent" | "error";

const fieldOrder: ContactField[] = ["name", "company", "email", "phone", "lines", "service", "privacy"];
const control = "field mt-2 h-[3.25rem] w-full px-4";
const colors = serviceColors;

/** Formulari de contacte: els camps, l'ordre i el missatge de confirmació són els del briefing (9.2). */
export function ContactForm({ locale, t }: { locale: Locale; t: Dictionary }) {
  const f = t.contact.form;
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  // «Servicio de interés»: se'n pot marcar més d'un, i «No lo sé aún» va sol (la mateixa regla que a la reserva).
  const [services, setServices] = useState<ServiceChoice[]>([]);

  // Si es ve del diagnòstic amb «Enviar mis respuestas», el resum entra al missatge (un sol cop).
  useEffect(() => {
    try {
      const summary = sessionStorage.getItem(diagnosisStorageKey);
      const message = form.current?.querySelector<HTMLTextAreaElement>('[name="message"]');
      if (!summary || !message || message.value) return;
      message.value = summary;
      sessionStorage.removeItem(diagnosisStorageKey);
    } catch {
      // Sense sessionStorage no hi ha res a omplir.
    }
  }, []);

  function read(): ContactInput {
    const data = new FormData(form.current ?? undefined);
    const text = (key: string) => String(data.get(key) ?? "");
    return {
      name: text("name"),
      company: text("company"),
      role: text("role"),
      email: text("email"),
      phone: text("phone"),
      lines: text("lines"),
      services,
      message: text("message"),
      privacy: data.get("privacy") === "on",
    };
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = read();
    const found = validateContact(input);
    setErrors(found);
    const first = fieldOrder.find((field) => found[field]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...input, [TRAP_FIELD]: String(new FormData(form.current ?? undefined).get(TRAP_FIELD) ?? "") }),
      });
      if (!response.ok || !wasDelivered(await response.json())) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  /** Treu l'error d'un camp quan es corregeix, sense esperar a enviar. */
  function revalidate(field: ContactField) {
    if (!errors[field]) return;
    const found = validateContact(read());
    if (!found[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  if (status === "sent") {
    return (
      <div role="status" className="form-card grid min-h-[28rem] place-items-center text-center">
        <div>
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-[image:var(--brand-gradient)]">
            <svg viewBox="0 0 24 24" className="size-8 text-white" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="display mx-auto mt-6 max-w-md text-2xl">{f.success}</p>
          <button
            type="button"
            className="btn btn-ghost mt-8"
            onClick={() => {
              setStatus("idle");
              setErrors({});
              setServices([]);
            }}
          >
            {f.again}
          </button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";
  const optional = <span className="font-normal text-slate">({f.optional})</span>;

  return (
    <form ref={form} noValidate onSubmit={submit} className="form-card grid gap-6" aria-busy={sending}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label={f.name} autoComplete="name" error={errors.name ? f.errors.name : undefined} onInput={() => revalidate("name")} required />
        <Field
          name="company"
          label={f.company}
          autoComplete="organization"
          error={errors.company ? f.errors.company : undefined}
          onInput={() => revalidate("company")}
          required
        />
        <Field name="role" label={f.role} hint={f.optional} autoComplete="organization-title" />
        <Field name="email" type="email" label={f.email} autoComplete="email" error={errors.email ? f.errors.email : undefined} onInput={() => revalidate("email")} required />
        <Field name="phone" type="tel" label={f.phone} autoComplete="tel" error={errors.phone ? f.errors.phone : undefined} onInput={() => revalidate("phone")} required />
        <Field
          name="lines"
          type="number"
          label={f.lines}
          hint={f.optional}
          min={1}
          inputMode="numeric"
          error={errors.lines ? f.errors.lines : undefined}
          onInput={() => revalidate("lines")}
        />
      </div>

      {/* Parany per a robots: fora de la vista i del teclat; una persona no l'omple mai. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Web
          <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold">
          {f.service} <span className="font-normal text-slate">({t.contact.form.serviceHint})</span>
        </legend>
        <div
          role="group"
          aria-label={f.service}
          aria-describedby={errors.service ? "service-error" : undefined}
          className="mt-2 grid gap-3 sm:grid-cols-2"
        >
          {serviceChoices.map((id) => (
            <label key={id} className="svc-choice" style={{ "--svc": colors[id] } as React.CSSProperties}>
              <input
                type="checkbox"
                name="service"
                value={id}
                checked={services.includes(id)}
                className="sr-only"
                onChange={() => {
                  const next = toggleTopic(services, id);
                  setServices(next);
                  if (next.length) setErrors((current) => ({ ...current, service: undefined }));
                }}
              />
              <span aria-hidden className="svc-choice-mark">
                {id === "unknown" ? "?" : <ServiceMark id={id} />}
              </span>
              <span>{id === "unknown" ? f.serviceUnknown : t.servicePages[id].name}</span>
            </label>
          ))}
        </div>
        {errors.service ? (
          <p id="service-error" className="mt-2 text-sm font-semibold text-pink-light">
            {f.errors.service}
          </p>
        ) : null}
      </fieldset>

      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          {f.message} {optional}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={4000}
          className="field mt-2 w-full resize-y px-4 py-3"
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate">
          <input
            type="checkbox"
            name="privacy"
            required
            className="mt-0.5 size-5 shrink-0 accent-[#b00080]"
            aria-invalid={errors.privacy || undefined}
            aria-describedby={errors.privacy ? "privacy-error" : undefined}
            onChange={() => revalidate("privacy")}
          />
          <span>
            {f.privacy}{" "}
            <Link href={`/${locale}/privacidad`} target="_blank" className="font-semibold text-sky-light underline underline-offset-4">
              {f.privacyLink}
            </Link>
          </span>
        </label>
        {errors.privacy ? (
          <p id="privacy-error" className="mt-2 text-sm font-semibold text-pink-light">
            {f.errors.privacy}
          </p>
        ) : null}
      </div>

      {status === "error" ? (
        <p role="alert" className="rounded-xl border border-magenta/50 bg-magenta/10 px-4 py-3 text-sm font-semibold text-pink-light">
          {f.errors.server}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary min-h-[3.4rem] w-full px-10 text-base sm:w-auto sm:justify-self-start" disabled={sending}>
        {sending ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
            {f.sending}
          </>
        ) : (
          f.submit
        )}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  hint,
  error,
  required,
  autoComplete,
  inputMode,
  min,
  onInput,
}: {
  name: string;
  label: string;
  type?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "numeric";
  min?: number;
  onInput?: () => void;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label} {hint ? <span className="font-normal text-slate">({hint})</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={min}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onInput={onInput}
        className={control}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-semibold text-pink-light">
          {error}
        </p>
      ) : null}
    </div>
  );
}
