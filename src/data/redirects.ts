// Redireccions permanents (308). Dues fonts:
// - Les adreces de la web vella de gestgroup.es (PHP de Blaupixel, vegeu docs/fonts.md). Quan el domini
//   apunti aquí, qui vingui de Google o d'un enllaç antic arriba a la pàgina que toca i no a una 404, i
//   Google passa el que tenien a les adreces noves.
// - Les adreces del web d'abans del briefing v2.1 que ja s'havien ensenyat.

export const legacyRedirects = [
  { source: "/index.php", destination: "/es" },
  { source: "/quienes-somos.php", destination: "/es/quienes-somos" },
  { source: "/gestcost.php", destination: "/es/gestcost" },
  // GestInnova va passar a dir-se GestMentoring al briefing; a la presentació la mentoria és a GestManager.
  { source: "/gestinnova.php", destination: "/es/gestmanager" },
  { source: "/gesthelp.php", destination: "/es/gesthelp" },
  { source: "/clientes.php", destination: "/es#clientes" },
  { source: "/contactar.php", destination: "/es/contacto" },
  // La seva «Nota legal» és la política de privacitat i la de galetes.
  { source: "/nota-legal.php", destination: "/es/privacidad" },
  // El blog només tenia un article, el cas dels 800 MDM, que el web nou no porta.
  { source: "/blog.php", destination: "/es" },
  { source: "/seccion/:path*", destination: "/es" },
  { source: "/blog-details.html", destination: "/es" },
  { source: "/es/blog/instalacion-de-800-mdm-microsoft-intune-en-dispositivos-samsung-3", destination: "/es" },
  { source: "/:lang(es|ca|fr|en)/empresa", destination: "/:lang/quienes-somos" },
] as const;
