# Gestgroup — web

Web nova de Gestgroup (gestgroup.es): **especialistes en comunicacions d'empresa**, de Girona. Negocien
amb els operadors, controlen les factures i donen suport 24/7 amb resposta en 20 minuts. Tres línies de
servei: **Gestcost**, **GestHelp** i **GestMentoring**. Acció principal: **«Reserva 20 minutos»** (una
reunió al Microsoft Bookings del comercial). Idiomes: castellà (per defecte, com la seva web), català,
francès i anglès (aquests dos, des de l'11-12-2026). Tot el que no és castellà és traducció nostra.

Les regles de casa (`~/.claude/CLAUDE.md`) valen aquí. Això és el que és propi d'aquest repositori.

## Briefing v2.1: el guió del web

L'11-12-2026 Gestgroup va passar un briefing (`docs/briefing-v2.1.md`, transcripció sencera) que canvia
què és l'empresa al web: deixa de ser consultoria d'IT i passa a ser només comunicacions. El briefing i el
redisseny de desembre són a `developer` i a `main` des de l'11-12-2026 (PR #7 i #8), i **producció
(`gestgroup-web.vercel.app`) ja els ensenya**: l'usuari ho va demanar per passar-los aquesta adreça, abans
que Gestgroup ho hagi validat.

- Els textos del briefing es copien literals i no s'amplien.
- Prohibit a tot arreu (textos, alt, metadades, URLs, noms de fitxer): «ahorro» i derivades;
  «gratis», «gratuito», «sin coste», «sin compromiso»; anglicismes visibles (SLA, RFP, CTO, CIO,
  blog…; excepció: GestMentoring); «telecomunicaciones» i «voz, fijo y móvil» (es diu «conectividad» o
  «comunicaciones»); i qualsevol servei d'IT general. Hi ha una prova que ho fa complir als diccionaris
  (`dictionaries.test.ts`), també en català («estalvi», «gratuït»…).
- Ni preus, ni imports, ni durades, ni la facturació.
- El calendari és el seu Microsoft Bookings. El briefing el vol incrustat; l'usuari va demanar (11-12-2026)
  ensenyar-los la reserva **amb el nostre disseny** com a simulació (vegeu «Pendent»). No es desa cap cita enlloc.
- Cap botó apunta a `#`: les adreces internes surten de `src/lib/routes.ts`.

## Ordres

- `pnpm dev` (Next amb `--webpack`: el Control d'aplicacions de Windows bloqueja el SWC natiu).
  Previsualització: `.claude/launch.json` (`gestgroup-dev`, `gestgroup-prod`).
- `pnpm build:local` per provar la build en local; `pnpm start` per mirar-la. Les animacions es jutgen
  amb la build de producció.
- `pnpm check` = typecheck + lint + tests. És el hook de pre-push (`.githooks/pre-push`, amb gitleaks).
- `pnpm logos` prepara els logos de clients de `_source/logos` a `public/clients` (fons blanc fora).
- **Node 24** (`engines`). `@types/node` va amb el 24.

## Contingut

- **Tot el que es diu del client és seu**: surt del briefing v2.1 o, el que ve d'abans, de
  `docs/fonts.md`. El que no quadra o falta és a «Pendent de confirmar» de `docs/briefing-v2.1.md`.
- Textos a `src/i18n/dictionaries/`. El castellà és la referència de tipus i és **literal del briefing**;
  el català, el francès i l'anglès són traducció nostra (els han de validar) i han de tenir les mateixes
  claus i llistes (hi ha una prova, que també hi aplica les paraules prohibides de cada idioma). Dades a `src/data/`.
- Les tres pàgines de servei són dades (`servicePages`, amb els tipus de `src/i18n/types.ts`): una llista
  de blocs (`cards`, `list`, `statement`) que pinta `ServiceView`.
- El que **no** és del briefing i hem posat nosaltres: els textos alternatius de les dues fotos de la
  portada, l'etiqueta de l'esfera dels 20 minuts (`start.dialLabel`), els títols de les dades de contacte, «Escríbenos», els errors del formulari i el tancament de
  «Quiénes somos» (reaprofita el de la portada).

## Redisseny de desembre de 2026

L'11-12-2026 Gestgroup va demanar un canvi de disseny i va passar un **model de pàgines** (maquetes en
PowerPoint), la plantilla corporativa, la presentació vella i una entrevista en vídeo. El context, la
guia d'implementació i el que els hem de demanar són a `docs/redisseny-2026-12.md`; l'aspecte, a
`docs/direccio-visual.md`. Els originals, a `_source/2026-12-redisseny/` (fora del repositori).

- La branca `feat/redesign-model-pages` (surt de `feat/briefing-v2.1`) refà amb el llenguatge del model
  la **portada**, «Quiénes somos» i les **tres pàgines de servei** (`ServiceView`). Contacte i les legals
  hereten colors i lletra, però tenen la maqueta d'abans.
- **El briefing mana sobre el text i el model sobre l'aspecte.** Els textos del model són de farciment i
  la presentació vella parla d'IT i d'estalvi: no se'n copia res.
- Les dues fotos de la portada són les del model (banc d'imatges, llicència per confirmar).
- **Dues coses s'aparten del briefing perquè l'usuari ho va demanar** (11-12-2026): la portada no té el
  tancament «¿Hablamos 20 minutos?» (4.7), i la pàgina de contacte té un sol titular, el de la reserva
  (fora «Hablemos 20 minutos»). S'ha de dir a Gestgroup.
- «Cómo empezamos» va ser una escena fosca unes hores (11-12-2026) i l'usuari la va voler en clar com
  la resta: no hi ha cap tram fosc dins del tema clar, i no s'hi torna.
- **El que hem afegit nosaltres i no és al briefing** (11-12-2026, apartat 6 de
  `docs/redisseny-2026-12.md`): el diagnòstic de cinc preguntes (`/[lang]/diagnostico`,
  `src/lib/diagnosis.ts` amb proves, i la crida de la portada), i a «Quiénes somos» el retrat i la cita
  del fundador, «Quién te atiende» i l'entrevista del pòdcast (`Interview`, que no carrega res de YouTube
  fins que es prem). Noms, càrrecs, cita, permís del vídeo i preguntes: pendents que Gestgroup ho confirmi.
- `ServiceMark` és l'anell del logotip tenyit del color de cada servei (etiqueta de la pàgina de servei,
  resultat del diagnòstic, formulari). **Proposta nostra, no un logotip oficial**: Gestgroup l'ha de
  validar, i no se li dona més pes (capçalera, peu, favicon) sense que ho diguin.
- Al formulari, «Servicio de interés» són quatre opcions a la vista (caselles, en 2 × 2), no un desplegable, i
  se'n pot marcar més d'una (`services` a `ContactInput`; «No lo sé aún» va sol), com a la reserva.
- El resultat del diagnòstic, a partir de 1024 px, va en dues columnes (titular i reserva a l'esquerra,
  els serveis a la dreta) perquè càpiga en una pantalla, i la targeta es porta a dalt en acabar. Compte:
  `scroll-margin-top` **se suma** al `scroll-padding-top` de la pàgina, que ja és l'alçada de la capçalera.
- **No hi ha pàgina de casos d'èxit**: no n'hi ha cap de publicat enlloc i no se n'inventen.
- Les seccions amb taques retallen només de costat (`overflow-x-clip`): amb `overflow-hidden` les
  rodones quedaven tallades rectes pel caire de la secció.
- **Cap taca (`.blob`) surt per dalt ni per baix de la seva secció** (res de `-bottom-…`, `-top-…` ni
  `bottom-[-…]`): la secció veïna, si té fons opac (`band`, xifres, peu), la talla recta. Pels costats sí
  que poden sortir. Ha passat tres cops; ho vigila `src/components/blobs.test.ts`.
- El selector d'idioma és `LanguageMenu` (desplegable amb bandera); un idioma nou s'afegeix a
  `locales` i `localeInfo` (`src/i18n/config.ts`), amb el seu diccionari, i les proves el cobreixen sol.

## Escenes

- Tot el moviment és **CSS lligat al scroll** (`animation-timeline`), sense JavaScript, dins de
  `@supports (animation-timeline: view())` i `prefers-reduced-motion: no-preference`. Fora d'aquests
  blocs, l'HTML i el CSS són la composició final.
- A les pàgines de servei hi ha **l'anatomia** (`Anatomy.tsx`, estils `.ana-`): un dibuix en SVG fet
  de tres peces (la factura a Gestcost, el mòbil a GestHelp, els graons a GestMentoring), una per punt
  del bloc. A partir de 1024 × 680 la secció queda fixa (300svh) i el scroll encaixa cada peça i encén
  el seu punt; més petit, el dibuix es munta en entrar. Els dibuixos no porten ni xifres ni imports.
  Quin bloc es pinta així ho diu `anatomyAt` a `ServiceView`.
- Compte amb la drecera `animation`: torna `animation-timeline` a `auto`. La línia de temps amb nom
  es declara **després** de les dreceres (va passar amb els números de l'anatomia).
- Dues escenes a la portada: el hero (anell, disc i foto a ritmes diferents) i **l'esfera dels 20 minuts** de «Cómo
  empezamos» (`Start.tsx`): secció fixa on el scroll fa avançar l'agulla fins a 20 i encén els tres
  passos. Al mòbil l'esfera va petita al costat del titular perquè tot càpiga en una pantalla.
- Les línies de temps amb nom porten `view-timeline-inset: 0px` (la pàgina té `scroll-padding-top`).
- L'anell de les xifres clau s'omple segons `gaugeFill` (`gauge.ts`, amb proves).
- La pila de factures del hero, `hero-phases.ts` i `useScrollProgress` es van treure amb el redisseny;
  Gestor Global, la factura de l'estalvi, el dial LeanIT i el tiquet, amb el briefing v2.1. Tot és a
  l'historial de git.
- Res de xips de xifres flotants ni del logotip girant: l'usuari els va trobar «molt d'IA» (23-10-2026).
- La resta de blocs entren amb `.reveal` (`RevealObserver`) i respecten `prefers-reduced-motion`.
- El logotip és el fitxer original (`public/images/gestgroup-logo.webp`); `icon.svg` encara és el
  redibuixat, provisional.

## Temes

- Clar i fosc. **Per defecte, el clar** (és el del model de pàgines), sigui quin sigui el del sistema;
  el botó de la capçalera (`ThemeToggle`) passa al fosc i ho desa a `localStorage` (`gg-theme`), i un
  script al `<head>` el posa abans de pintar.
- El canvi de tema s'anima: el tema nou s'obre en cercle des del botó (View Transitions,
  `data-theme-switch` i `theme-open` a `globals.css`). Sense suport o amb menys moviment, canvia de cop.
- Els tokens de `globals.css` són **papers, no colors**: `night` = fons, `night-2` = targetes, `snow` =
  text, `slate` = text secundari. En clar canvien de valor; les classes (`bg-night`, `text-snow`…) no.
  Res de `dark:` ni de blancs fixos: si un color ha de canviar amb el tema, ha de ser un token.
- Text petit de color: `text-sky-light` i `text-pink-light` (més clars en fosc, més foscos en clar).

## Portada

- L'ordre és el de l'apartat 4 del briefing, amb dos blocs nostres pel mig: hero → «Tres formas de
  ayudarte» (`#servicios`, una targeta per servei) → crida al diagnòstic → «Especialistas, no
  generalistas» → xifres → «Cómo empezamos» → clients → entrevista. Sense el tancament (4.7).

- Les targetes de «Tres formas de ayudarte» són `svc-tile`: clares, amb el dibuix de l'anatomia de cada
  servei a dalt (`ServiceArt`, sense els números), que es munta en entrar i s'obre una mica en passar-hi.
  Les de color pla (`svc-card`) continuen a «Quiénes somos» i al peu de les pàgines de servei.
  La frase del briefing «Contrata cada servicio por separado o la línea completa» ja no surt a la
  portada (l'usuari la va treure l'11-12-2026; s'ha de dir a Gestgroup); sí al peu de les pàgines de servei.

## Pàgines

- `/[lang]` portada, `/[lang]/gestcost`, `/[lang]/gesthelp`, `/[lang]/gestmentoring`,
  `/[lang]/quienes-somos`, `/[lang]/diagnostico`, `/[lang]/contacto` (amb `#reunion`, on porten tots els botons «Reserva 20
  minutos»), `/[lang]/aviso-legal`, `/[lang]/privacidad` i `/[lang]/cookies`. Les legals són en castellà
  en tots dos idiomes (`lang="es"`), com a la seva web.
- `/[lang]/empresa` i `/[lang]/casos/…` (el web d'abans) redirigeixen des de `next.config.ts`.
- `src/proxy.ts` només fa la redirecció de l'arrel a l'idioma del navegador.

## Pendent

- **La reserva és una simulació** (`BookingFlow`, `src/lib/booking.ts` amb proves): quatre passos (tema, i se'n
  pot triar més d'un, `toggleTopic`; «No lo sé aún» va sol,
  dia i hora, dades, confirmació) amb hores inventades, i no reserva ni envia res; ho diu l'etiqueta
  «Demostración» i l'avís del final. És per ensenyar a Gestgroup com quedaria amb el nostre disseny. Per
  fer-la de debò cal l'accés al seu Microsoft Bookings per API (permís del seu administrador; no s'ha
  comprovat què permet): llavors `slotsFor` demana la disponibilitat real i el pas final crea la cita.
  Si prefereixen l'incrustat, la seva pàgina va a `NEXT_PUBLIC_BOOKINGS_URL` i la simulació deixa de sortir.
- A partir de 1024 px la targeta de la reserva va **al costat del titular** (no a sota), perquè es vegi sencera
  amb el botó «Continuar» sense fer scroll; les dades de contacte, sota el titular. Al mòbil: titular, targeta, dades.
- Qui ve del diagnòstic (botó de reserva o «Enviar mis respuestas») porta les respostes a la cita i els
  serveis recomanats ja triats. Les respostes **no s'ensenyen** a la reserva (l'usuari ho va treure l'11-12-2026):
  viatgen per darrere, per al dia que la cita es creï de debò (`gg-diagnostico-cita` a sessionStorage).
- **WhatsApp**: el botó de la pàgina de contacte només surt amb `NEXT_PUBLIC_WHATSAPP` (xifres amb el 34).
  A la seva web només hi ha el fix: s'ha de demanar a Gestgroup quin número té WhatsApp.
- Si s'acaba incrustant el Bookings, la política de galetes ha de dir que hi ha un servei de Microsoft.
- **El formulari no s'envia enlloc**: `/api/contact` valida i respon `delivered: false`. S'ha de preguntar
  a Gestgroup a quin correu el volen (fins ara es comptava amb `gestgroup@gestgroup.es`); l'enviament
  (Resend) és a la PR #5.
- **«Actualidad»** no és al menú ni al peu: aquest web no té notícies. S'ha de decidir amb Gestgroup.
- La traducció al català, el cas MDM (tret), l'avís legal i la resta de preguntes: «Pendent de
  confirmar» de `docs/briefing-v2.1.md`.
- `og:image` pròpia.

## Ja no és una demo

- Va ser una demo per a un lead amb el kit de Nertel (enllaç personal, pàgina de bloqueig i PostHog).
  Gestgroup l'ha acceptada (12-11-2026) i el kit s'ha tret sencer: res de `src/demo-kit`,
  `posthog-js` ni `demo:link`. No s'hi torna a posar.
- Públic a `gestgroup-web.vercel.app` des del 12-11-2026. Les variables de la demo i de PostHog s'han
  esborrat de Vercel: el projecte no en té cap.
- Sota el peu hi ha la franja «Web feta per Nertel» (`nertel-credit.ts`), com a les altres webs de
  clients. Quan passi a `gestgroup.es`, canvia-hi el `utm_source` (i la prova).
- El web no fa servir galetes pròpies (el tema es desa a `localStorage`): la política de galetes s'ha de
  refer quan passi al domini, i l'avís legal l'ha de revisar Gestgroup.

## Git

- Branca d'integració: `developer`. A `main` no s'hi puja a mà.
- Repositori públic a GitHub (`nertelai-art/gestgroup-web`, des del 23-10-2026); branca per defecte
  `developer`, fusions amb merge commit.
- Vercel (`gestgroup-web`, avatar amb la «G» des del 23-10-2026). Producció només des de `main` (ho
  vigila `ignoreCommand` de `vercel.json`) i només quan l'usuari ho diu.
  - **La branca de producció del projecte encara és `developer`**: s'ha de canviar a `main` a
    Settings → Environments → Production (l'API no ho permet). Mentrestant, els pushos a `developer`
    no construeixen res (els para `ignoreCommand`).
  - El primer desplegament des de la CLI, Vercel el va posar a producció tot sol
    (`gestgroup-web.vercel.app`, 23-10-2026), darrere la porta de la demo. Els següents, amb
    `vercel deploy` sense `--prod`, són previsualitzacions.
  - Des de la CLI: `pnpm --config.cache-dir=C:/Users/nerte/.pnpm-dlx dlx vercel@65.2.0 …`.
    `.vercelignore` deixa fora `.env*.local` i `_source/`. Les crides `vercel api`, des de PowerShell.
  - El 12-11-2026 les builds de producció petaven a `next/font` («Cannot read properties of null
    (reading '1')») i les de previsualització no: la memòria cau de build de producció era vella.
    `vercel deploy --prod --force` (sense memòria cau) ho va resoldre.
  - Pla Pro: s'hi pot allotjar la web d'un client (ús comercial).
  - No hi ha promoció automàtica a `main`: es fa per avanç ràpid des de `developer` (`git push origin main`,
    sense forçar), i producció es desplega amb la CLI **des de la branca `main` local**
    (`vercel link` i `vercel deploy --prod`; `ignoreCommand` mira la branca). `vercel link` afegeix línies a
    `.gitignore` i un `VERCEL_OIDC_TOKEN` a `.env.local`: es desfà després.
- **Previsualització del briefing v2.1: `gestgroup-v2.vercel.app`**, lligada a la branca
  `feat/briefing-v2.1` (11-12-2026), per ensenyar-la a Gestgroup. Perquè s'hi entri sense sessió es va
  desactivar la «Vercel Authentication» del projecte (ho va demanar l'usuari): **totes les
  previsualitzacions són públiques** per a qui en tingui l'enllaç. El briefing ja s'ha fusionat (11-12-2026): **queda pendent** treure
  el domini i tornar-la a activar. El connector de Vercel no pot escriure al projecte: es fa amb la CLI.
- El web no s'indexa (`noindex`) mentre no sigui al domini del client (`SITE_INDEXABLE=true` ho obre).
