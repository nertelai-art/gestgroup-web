"use client";

import Image from "next/image";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

/** L'entrevista a l'Albert Giró al pòdcast «Gana & Sé Feliz» (Miquel Pino), a YouTube: 73 minuts. */
const videoId = "zGlUmBO57xs";
/** On comença: el minut 29, que és on apuntava l'enllaç que ens va passar Gestgroup (docs/redisseny-2026-12.md). */
const startAt = 1750;

/**
 * El vídeo de l'entrevista. Fins que no es prem, no es carrega res de YouTube: hi ha un cartell nostre
 * (el retrat i el degradat), i el reproductor (domini sense galetes) només entra amb el clic.
 */
export function Interview({ t }: { t: Dictionary }) {
  const v = t.interview;
  const [playing, setPlaying] = useState(false);
  return (
    <section aria-labelledby="entrevista-title" className="relative overflow-x-clip py-20 md:py-28">
      <span aria-hidden className="bubble drift -right-20 top-10 size-72 max-md:hidden" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="entrevista-title" className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
            {v.title}
          </h2>
          <p className="reveal mt-5 text-lg text-slate md:text-xl" style={{ "--i": 1 } as React.CSSProperties}>
            {v.text}
          </p>
          <p className="reveal mt-4 text-sm text-slate" style={{ "--i": 2 } as React.CSSProperties}>
            {v.note}
          </p>
        </div>
        <div className="video-frame reveal" style={{ "--i": 1 } as React.CSSProperties}>
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&start=${startAt}`}
              title={v.frameTitle}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button type="button" className="video-poster" onClick={() => setPlaying(true)}>
              <Image src="/images/gestgroup-g-gris.webp" alt="" width={342} height={349} className="video-poster-mark" />
              <span className="video-poster-face">
                <Image src="/images/equipo-albert.webp" alt="" width={480} height={480} sizes="12rem" />
              </span>
              <span className="video-play">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M8.5 5.5v13l10.5-6.5z" fill="currentColor" />
                </svg>
              </span>
              <span className="video-label">{v.play}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
