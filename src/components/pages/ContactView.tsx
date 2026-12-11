import { ContactForm } from "@/components/sections/ContactForm";
import { Words } from "@/components/sections/Words";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * «Contacto» (briefing, apartat 9). La reserva (#reunion) va damunt del formulari i és on porten tots
 * els botons «Reserva 20 minutos». El calendari és el Microsoft Bookings de Gestgroup, incrustat: aquí
 * no es fa cap sistema de reserves.
 */
export function ContactView({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.contact;
  return (
    <>
      <section aria-labelledby="contacte-title" className="relative overflow-hidden pb-10 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div aria-hidden className="absolute inset-x-0 top-0 h-full bg-[image:radial-gradient(ellipse_at_top,rgba(77,70,192,0.3),transparent_65%)]" />
        <div className="container-x relative">
          <h1 id="contacte-title" className="display reveal-words text-[clamp(2.5rem,7vw,5.75rem)]">
            <Words text={c.title} />
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg text-slate md:text-xl" style={{ "--i": 3 } as React.CSSProperties}>
            {c.lead}
          </p>
        </div>
      </section>

      <section id="reunion" aria-labelledby="reunion-title" className="scroll-mt-[var(--header-h)] py-12 md:py-16">
        <div className="container-x">
          <h2 id="reunion-title" className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
            {c.booking.title}
          </h2>
          <p className="reveal mt-5 max-w-3xl text-lg text-slate">{c.booking.text}</p>
          <Booking t={t} />
        </div>
      </section>

      <section id="formulario" aria-labelledby="formulari-title" className="scroll-mt-[var(--header-h)] py-12 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 id="formulari-title" className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
              {c.formTitle}
            </h2>
            <div className="reveal mt-8">
              <ContactForm locale={locale} t={t} />
            </div>
          </div>
          <dl className="reveal grid content-start gap-8 lg:pt-24">
            <div>
              <dt className="eyebrow text-slate">{c.phoneTitle}</dt>
              <dd className="mt-2">
                <a href={site.phoneHref} className="display num text-3xl transition-colors hover:text-sky-light">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-slate">{c.emailTitle}</dt>
              <dd className="mt-2">
                <a href={`mailto:${site.email}`} className="text-lg font-semibold transition-colors hover:text-sky-light">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-slate">{c.addressTitle}</dt>
              <dd className="mt-2">
                <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="text-lg text-snow/90 underline-offset-4 hover:text-snow hover:underline">
                  {site.street}, {site.postalCode} {site.city}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

/**
 * El calendari de Microsoft Bookings. A l'escriptori, incrustat a amplada completa; al mòbil, un botó
 * que obre la pàgina de Bookings en una pestanya nova (l'iframe hi queda massa estret). Mentre Gestgroup
 * no ens passi la seva pàgina, es diu ben clar que el calendari encara no hi és.
 */
function Booking({ t }: { t: Dictionary }) {
  const b = t.contact.booking;
  if (!site.bookingsUrl.startsWith("https://")) {
    return (
      <div className="reveal mt-10 grid min-h-[18rem] place-items-center rounded-[1.75rem] border-2 border-dashed border-line bg-night-2 p-8 text-center">
        <div>
          <p className="mx-auto max-w-md text-lg text-slate">{b.pending}</p>
          <p className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={site.phoneHref} className="btn btn-primary num">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="reveal mt-10">
      <a href={site.bookingsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary md:hidden">
        {b.mobile}
      </a>
      <iframe
        src={site.bookingsUrl}
        title={b.frameTitle}
        loading="lazy"
        className="hidden h-[52rem] w-full rounded-[1.75rem] border border-line bg-white md:block"
      />
    </div>
  );
}
