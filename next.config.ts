import type { NextConfig } from "next";
import { legacyRedirects } from "./src/data/redirects";

const nextConfig: NextConfig = {
  experimental: {
    // L'únic layout arrel és el de /[lang]: sense això, una adreça sense idioma surt amb la 404 nua de Next.
    globalNotFound: true,
  },
  // La web vella de gestgroup.es (`src/data/redirects.ts`) i les adreces que ja s'havien ensenyat.
  async redirects() {
    return [
      ...legacyRedirects.map((redirect) => ({ ...redirect, permanent: true })),
      // GestMentoring era una línia del briefing v2.1; a la presentació del 14-12-2026 la mentoria és dins de GestManager.
      { source: "/:lang(es|ca|fr|en)/gestmentoring", destination: "/:lang/gestmanager", permanent: false },
      { source: "/:lang(es|ca|fr|en)/casos/:path*", destination: "/:lang", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Sense «immutable» a /clients: els noms dels logos no porten hash i es poden tornar a preparar.
    ];
  },
};

export default nextConfig;
