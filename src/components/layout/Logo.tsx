import Image from "next/image";

/**
 * El logotip de Gestgroup: el fitxer original (anell + «Gestgroup»), tret de les presentacions que ens
 * van passar l'11-12-2026 (docs/direccio-visual.md). Substitueix l'anell que havíem redibuixat a partir
 * del PNG de 59 px de la seva web. En tema fosc s'aclareix (--logo-filter) perquè «group» es llegeixi.
 *
 * `src/app/icon.svg` encara és l'anell redibuixat: de la icona no en tenim el vectorial.
 */
export function Logo({ className, title = "Gestgroup" }: { className?: string; title?: string }) {
  return (
    <Image
      src="/images/gestgroup-logo.webp"
      alt={title}
      width={520}
      height={138}
      priority
      sizes="12rem"
      className={`h-[2.35em] w-auto [filter:var(--logo-filter)] ${className ?? ""}`}
    />
  );
}
