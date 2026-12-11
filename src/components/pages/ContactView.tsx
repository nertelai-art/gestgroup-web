import { BookingFlow } from "@/components/sections/BookingFlow";
import { ContactForm } from "@/components/sections/ContactForm";
import { Words } from "@/components/sections/Words";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const icons = {
  phone: "M6.6 3h3l1.4 4-2 1.300a11 11 0 0 0 5.7 5.700l1.3-2 4 1.400v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3z",
  email: "M3.5 6.500h17v11h-17zM3.5 7l8.5 6.500L20.5 7",
  address: "M12 21s-6.5-5.8-6.5-10.500a6.5 6.5 0 0 1 13 0C18.5 15.2 12 21 12 21zM12 8.200a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.600z",
  whatsapp: "M4 20l1.3-4.200a8 8 0 1 1 3 2.900zM9.300 8.800c0 3 2.900 5.900 5.900 5.900l1-1.300-2-1-0.700 0.800a4 4 0 0 1-2.600-2.600l0.800-0.700-1-2z",
} as const;

function Icon({ name, className }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

/**
 * «Contacto» (briefing, apartat 9). La reserva (#reunion) obre la pàgina i és on porten tots els botons
 * «Reserva 20 minutos»; al costat, el telèfon, el correu i l'adreça, i a sota el formulari. El briefing
 * hi posava un titular de pàgina («Hablemos 20 minutos») damunt del de la reserva: eren tres titulars
 * seguits dient el mateix i l'usuari el va treure (11-12-2026). El calendari és el Microsoft Bookings
 * de Gestgroup. Mentre no ens en passin l'accés, s'hi ensenya la reserva amb el nostre disseny com a
 * simulació (`BookingFlow`): l'usuari la va demanar l'11-12-2026 perquè Gestgroup vegi com quedarà.
 */
export function ContactView({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.contact;
  const ways: { icon: keyof typeof icons; label: string; value: string; href: string; color: string; external: boolean }[] = [
    { icon: "phone", label: c.phoneTitle, value: site.phone, href: site.phoneHref, color: "#1d74b3", external: false },
    { icon: "email", label: c.emailTitle, value: site.email, href: `mailto:${site.email}`, color: "#6a52e0", external: false },
    { icon: "address", label: c.addressTitle, value: `${site.street}, ${site.postalCode} ${site.city}`, href: site.mapsHref, color: "#b00080", external: true },
    // Només surt quan Gestgroup ens digui un número amb WhatsApp (NEXT_PUBLIC_WHATSAPP): no en tenim cap.
    ...(site.whatsapp ? [{ icon: "whatsapp" as const, label: "WhatsApp", value: `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}`, color: "#1d74b3", external: true }] : []),
  ];
  return (
    <>
      <section id="reunion" aria-labelledby="reunion-title" className="relative overflow-x-clip pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+4.5rem)]">
        <span aria-hidden className="aurora -right-40 -top-56 size-[42rem] max-md:size-[24rem]" />
        <span aria-hidden className="bubble left-[5%] top-[16%] size-48 max-md:hidden" />
        <span aria-hidden className="blob -left-28 bottom-10 size-64 rotate-180 max-md:hidden" />
        <div className="container-x relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <h1 id="reunion-title" className="display reveal-words text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.05]">
                <Words text={c.booking.title} />
              </h1>
              <p className="reveal mt-6 max-w-2xl text-lg text-slate md:text-xl" style={{ "--i": 3 } as React.CSSProperties}>
                {c.booking.text}
              </p>
            </div>
            <ul className="grid gap-4">
              {ways.map((way, i) => (
                <li key={way.icon} className="reveal" style={{ "--i": i + 2 } as React.CSSProperties}>
                  <a
                    href={way.href}
                    className="contact-way"
                    style={{ "--svc": way.color } as React.CSSProperties}
                    {...(way.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className="contact-way-icon">
                      <Icon name={way.icon} className="size-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="eyebrow block text-slate">{way.label}</span>
                      <span className={`mt-1 block break-words font-semibold ${way.icon === "phone" ? "display num text-2xl" : "text-lg"}`}>{way.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Booking locale={locale} t={t} />
        </div>
      </section>

      <section id="formulario" aria-labelledby="formulari-title" className="band relative scroll-mt-[var(--header-h)] overflow-x-clip py-20 md:py-28">
        <span aria-hidden className="blob drift -right-24 top-16 size-56 max-md:hidden" />
        <div className="container-x relative mx-auto max-w-5xl">
          <h2 id="formulari-title" className="display plate reveal text-[clamp(1.7rem,3.6vw,2.9rem)]">
            {c.formTitle}
          </h2>
          <div className="reveal mt-10">
            <ContactForm locale={locale} t={t} />
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * La reserva. Amb la pàgina de Microsoft Bookings de Gestgroup (`NEXT_PUBLIC_BOOKINGS_URL`), el seu
 * calendari incrustat (al mòbil, un botó que l'obre en una pestanya nova: l'iframe hi queda massa
 * estret). Sense, la simulació de la reserva amb el nostre disseny, que diu ben clar que no reserva res.
 */
function Booking({ locale, t }: { locale: Locale; t: Dictionary }) {
  const b = t.contact.booking;
  if (!site.bookingsUrl.startsWith("https://")) return <BookingFlow locale={locale} t={t} />;
  return (
    <div className="reveal mt-12">
      <a href={site.bookingsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary md:hidden">
        {b.mobile}
      </a>
      <iframe src={site.bookingsUrl} title={b.frameTitle} loading="lazy" className="booking-frame hidden h-[52rem] w-full md:block" />
    </div>
  );
}
