# Gestgroup — web

Web nova de Gestgroup (gestgroup.es): **especialistes en comunicacions d'empresa**, de Girona. Negocien
amb els operadors, controlen les factures i donen suport 24/7 amb resposta en 20 minuts. Tres línies de
servei: **Gestcost**, **GestHelp** i **GestMentoring**. Acció principal: **«Reserva 20 minutos»** (una
reunió al Microsoft Bookings del comercial). Idiomes: castellà (per defecte, com la seva web) i català.

Les regles de casa (`~/.claude/CLAUDE.md`) valen aquí. Això és el que és propi d'aquest repositori.

## Briefing v2.1: el guió del web

L'11-12-2026 Gestgroup va passar un briefing (`docs/briefing-v2.1.md`, transcripció sencera) que canvia
què és l'empresa al web: deixa de ser consultoria d'IT i passa a ser només comunicacions. La branca
`feat/briefing-v2.1` l'aplica; **producció encara ensenya el web d'abans** (el que Gestgroup va acceptar
el 12-11-2026) fins que validin la previsualització.

- Els textos del briefing es copien literals i no s'amplien.
- Prohibit a tot arreu (textos, alt, metadades, URLs, noms de fitxer): «ahorro» i derivades;
  «gratis», «gratuito», «sin coste», «sin compromiso»; anglicismes visibles (SLA, RFP, CTO, CIO,
  blog…; excepció: GestMentoring); «telecomunicaciones» i «voz, fijo y móvil» (es diu «conectividad» o
  «comunicaciones»); i qualsevol servei d'IT general. Hi ha una prova que ho fa complir als diccionaris
  (`dictionaries.test.ts`), també en català («estalvi», «gratuït»…).
- Ni preus, ni imports, ni durades, ni la facturació.
- Cap sistema de reserves propi: el calendari és el seu Microsoft Bookings, incrustat.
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
  el català és traducció nostra (l'han de validar) i ha de tenir les mateixes claus i llistes (hi ha una
  prova). Dades a `src/data/`.
- Les tres pàgines de servei són dades (`servicePages`, amb els tipus de `src/i18n/types.ts`): una llista
  de blocs (`cards`, `list`, `statement`) que pinta `ServiceView`.
- El que **no** és del briefing i hem posat nosaltres: les etiquetes de la pila de factures del hero,
  els títols de les dades de contacte, «Escríbenos», els errors del formulari i el tancament de
  «Quiénes somos» (reaprofita el de la portada).

## Escenes

- Només en queda una: la primera pantalla (pila de factures de comunicacions en 3D CSS que l'auditor
  marca, s'ordena i rep el segell «Bajo control»). La coreografia és a `hero-phases.ts`, TypeScript pur
  amb proves. Gestor Global (l'esquema CIO), la factura de l'estalvi, el dial LeanIT i el tiquet del
  suport es van treure amb el briefing v2.1: són a l'historial de git, abans de `feat/briefing-v2.1`.
- La primera pantalla porta a l'HTML la pila desordenada (el que es veu en arribar), no l'estat final:
  és l'única excepció. Amb moviment reduït es pinta ordenada i segellada.
- Res de xips de xifres flotants ni del logotip girant: l'usuari els va trobar «molt d'IA» (23-10-2026).
- Progrés en refs i DOM tocat directament des del scroll (`useScrollProgress`); mai `setState` per
  fotograma. S'actualitza a l'esdeveniment, sense rAF: en un panell de navegador amagat el rAF no corre.
- La resta de blocs entren amb `.reveal` (`RevealObserver`) i respecten `prefers-reduced-motion`.
- Direcció visual i logotip: `docs/direccio-visual.md`. El logotip és redibuixat i provisional.

## Temes

- Fosc i clar. Per defecte, el del sistema; el botó de la capçalera (`ThemeToggle`) el fixa i el desa a
  `localStorage` (`gg-theme`), i un script al `<head>` el posa abans de pintar.
- Els tokens de `globals.css` són **papers, no colors**: `night` = fons, `night-2` = targetes, `snow` =
  text, `slate` = text secundari. En clar canvien de valor; les classes (`bg-night`, `text-snow`…) no.
  Res de `dark:` ni de blancs fixos: si un color ha de canviar amb el tema, ha de ser un token.
- Text petit de color: `text-sky-light` i `text-pink-light` (més clars en fosc, més foscos en clar).

## Portada

- L'ordre és el de l'apartat 4 del briefing: hero → «Tres formas de ayudarte» (`#servicios`, una targeta
  per servei) → «Especialistas, no generalistas» → xifres → «Cómo empezamos» → clients → tancament.

## Pàgines

- `/[lang]` portada, `/[lang]/gestcost`, `/[lang]/gesthelp`, `/[lang]/gestmentoring`,
  `/[lang]/quienes-somos`, `/[lang]/contacto` (amb `#reunion`, on porten tots els botons «Reserva 20
  minutos»), `/[lang]/aviso-legal`, `/[lang]/privacidad` i `/[lang]/cookies`. Les legals són en castellà
  en tots dos idiomes (`lang="es"`), com a la seva web.
- `/[lang]/empresa` i `/[lang]/casos/…` (el web d'abans) redirigeixen des de `next.config.ts`.
- `src/proxy.ts` només fa la redirecció de l'arrel a l'idioma del navegador.

## Pendent

- **El calendari de reserves no hi és**: Gestgroup ens ha de passar la seva pàgina de Microsoft Bookings.
  Va a `NEXT_PUBLIC_BOOKINGS_URL`; mentre no hi sigui, `#reunion` ensenya un avís amb el telèfon i el
  correu. Quan hi sigui, la política de galetes ha de dir que hi ha un servei de Microsoft incrustat.
- **El formulari no s'envia enlloc**: `/api/contact` valida i respon `delivered: false`. Ha d'arribar a
  `gestgroup@gestgroup.es`; l'enviament (Resend) és a la PR #5.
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
- **Previsualització del briefing v2.1: `gestgroup-v2.vercel.app`**, lligada a la branca
  `feat/briefing-v2.1` (11-12-2026), per ensenyar-la a Gestgroup. Perquè s'hi entri sense sessió es va
  desactivar la «Vercel Authentication» del projecte (ho va demanar l'usuari): **totes les
  previsualitzacions són públiques** per a qui en tingui l'enllaç. Quan el briefing es fusioni, es treu
  el domini i es torna a activar. El connector de Vercel no pot escriure al projecte: es fa amb la CLI.
- El web no s'indexa (`noindex`) mentre no sigui al domini del client (`SITE_INDEXABLE=true` ho obre).
