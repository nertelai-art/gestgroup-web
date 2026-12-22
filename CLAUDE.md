# Gestgroup — web

Web nova de Gestgroup (gestgroup.es): **consultoria d'optimització de costos i recursos d'IT**, de
Girona («Tu consultoría que piensa en el ahorro»). Quatre línies de servei: **Gestcost**, **GestHelp**,
**GestManager** i **GestWorld**. Acció principal: **«Reserva 20 minutos»** (porta a la reserva de la
pàgina de contacte): és del briefing v2.1, i el correu del 14-12-2026 de Gestgroup només parlava de format; es
va treure per error amb la presentació i es va recuperar el 22-12-2026. Idiomes: castellà (per defecte), català, francès i anglès; tot el que no és
castellà és traducció nostra.

Les regles de casa (`~/.claude/CLAUDE.md`) valen aquí. Això és el que és propi d'aquest repositori.

## La presentació del 14-12-2026 mana

El 14-12-2026 Gestgroup va dir que el model de pàgines amb què havíem fet el redisseny era «el formato de
las plantillas del principio» i va passar «el formato adecuado»: una presentació comercial de 14
diapositives i la plantilla PowerPoint. **L'usuari va decidir el mateix dia que el web n'agafa el format i
el contingut**, i això passa per davant del briefing v2.1. Tot és a `docs/presentacio-2026-12.md`: d'on
surt cada pàgina, què hem fet diferent i què s'ha de confirmar.

- **Les paraules prohibides del briefing v2.1 ja no valen** («ahorro», «telecomunicaciones», IT general,
  anglicismes): la presentació les fa servir. Per què: l'usuari va triar «format i contingut del PDF».
  `docs/briefing-v2.1.md` es queda com a història; no se n'aplica res que la presentació contradigui.
- Els textos de la presentació es copien i no s'amplien; només s'hi corregeixen errades evidents.
- **Mai el nom del client per a qui era la presentació** (hi ha una prova), ni els mòbils ni els correus
  personals de la diapositiva de contacte: el repositori és públic.
- Ni preus ni imports (hi ha una prova). Cap botó apunta a `#`: les adreces surten de `src/lib/routes.ts`.
- L'usuari va dir de publicar-ho a `gestgroup-web.vercel.app` el 22-12-2026 (PR #11 i #5), abans que Gestgroup ho
  hagi validat.

## Ordres

- `pnpm dev` (Next amb `--webpack`: el Control d'aplicacions de Windows bloqueja el SWC natiu).
  Previsualització: `.claude/launch.json` (`gestgroup-dev`, `gestgroup-prod`).
- `pnpm build:local` per provar la build en local; `pnpm start` per mirar-la.
- `pnpm check` = typecheck + lint + tests. És el hook de pre-push (`.githooks/pre-push`, amb gitleaks).
- `pnpm logos` prepara els logos de clients de `_source/logos` a `public/clients` (fons blanc fora).
- **Node 24** (`engines`). `@types/node` va amb el 24.
- Si `pnpm typecheck` es queixa d'una pàgina que ja no existeix, és `.next/types` vell: esborra'n la carpeta.

## Contingut

- Textos a `src/i18n/dictionaries/`. El castellà és la referència de tipus i surt de la presentació; el
  català, el francès i l'anglès són traducció nostra (els han de validar) i han de tenir les mateixes
  claus, llistes, xifres, noms de servei i fotos (hi ha proves).
- Cada pàgina de servei té a més `blocks` (`ServiceBlock`: passos amb l'anell del 33 %, anàlisi gratuïta,
  targetes, el ventall del suport, la franja de GestWorld), que surten de les diapositives bones del
  PowerPoint de 64. **La resta d'aquell PowerPoint és plantilla sense omplir** (lorem ipsum, equip i
  gràfics falsos): no se'n treu res. Detall a `docs/presentacio-2026-12.md`.
- Les quatre pàgines de servei són dades (`servicePages`, amb `ServicePage` de `src/i18n/types.ts`):
  nom, la paraula de color, lema, text i tres punts (lletra del cercle, títol, subtítol i text).
- El color de cada línia és a `src/lib/service-colors.ts` (un sol lloc): COST magenta, HELP blau,
  MANAGER verd blavós, WORLD violeta.
- El que **no** és de la presentació i hem posat nosaltres: els textos alternatius de les fotos, «Reserva
  20 minutos» (briefing v2.1), el títol «Nuestras líneas», la reserva, el formulari, el diagnòstic i l'entrevista.

## Aspecte

`docs/direccio-visual.md` descriu el model d'abans; el que val ara és el de la presentació:

- Pàgines blanques; titular de secció en majúscules centrades (`SectionTitle`). **Sense l'ona blava a
  sota**: l'usuari la va fer treure de tot arreu (14-12-2026).
- Degradat cian → violeta (`--brand-gradient`, `--tile-gradient`), enfosquit perquè el blanc s'hi llegeixi.
- Lletres: Open Sans (text), Source Sans 3 (titulars de secció i lema) i Work Sans (rètols gruixuts:
  «GEST COST», anys, xifres). Són les que porta incrustades el PDF.
- El rètol d'una línia és «GEST» en negre i la segona paraula del color de la línia (`.svc-name`), amb la
  barra inclinada de degradat (`.svc-bar`).
- **«Gestgroup en números» és l'únic tram de color ple** (blanc sobre la foto tenyida, com a la
  diapositiva). La resta és clara: l'11-12-2026 l'usuari no va voler trams foscos dins del tema clar.
- **Un sol model de targeta: l'escaquer de «Servicios»** (rajoles enganxades, unes de blanques i unes de
  plenes de degradat). A «Servicios» són `.tiles`/`.tile` i a la resta `.checker`/`.sq` (`.sq-fill` la plena);
  **`.tile` no es toca ni es reaprofita** (hi ha una prova: en reaprofitar-la es van trencar). Rebutjats per
  l'usuari el 14-12-2026: targeta blanca amb vora de color («molt d'IA»), plafó partit per línies fines
  («sense personalitat») i rajoles tenyides amb una lletra gegant de contorn.
- La portada és una franja de degradat **de banda a banda**, tallada en diagonal, amb el perfil retallat.
  Rebutjats el 14-12-2026: el plafó esglaonat darrere del cap i el plafó arrodonit («una card gran, poc
  integrada»).
- Res de xips de xifres flotants ni del logotip girant: l'usuari els va trobar «molt d'IA» (23-10-2026).
- Les animacions són entrades discretes (`.reveal`, `RevealObserver`) i el ventall del suport, que s'obre
  en entrar; totes respecten `prefers-reduced-motion`. Les escenes fixes d'abans (anatomia, esfera dels
  20 minuts) es van treure amb aquest canvi i són a l'historial de git. **A `globals.css` encara hi ha
  estils seus sense fer servir** (`.ana-`, `.dial`, `.hero-art`, `.svc-tile`…): es poden netejar.
- Compte amb la drecera `animation`: torna `animation-timeline` a `auto`.
- Cap taca (`.blob`) surt per dalt ni per baix de la seva secció; ho vigila `src/components/blobs.test.ts`.
- El logotip és el fitxer original (`public/images/gestgroup-logo.webp`); `gestgroup-anillo.webp` n'és
  l'anell retallat. `icon.svg` encara és el redibuixat, provisional.
- La memòria cau d'imatges de `next dev` no nota que un fitxer ha canviat si conserva el nom: canvia-li el nom.

## Temes

- Clar i fosc. **Per defecte, el clar**, sigui quin sigui el del sistema; el botó de la capçalera
  (`ThemeToggle`) passa al fosc i ho desa a `localStorage` (`gg-theme`), i un script al `<head>` el posa
  abans de pintar. El canvi s'anima amb View Transitions (`theme-open` a `globals.css`).
- Els tokens de `globals.css` són **papers, no colors**: `night` = fons, `night-2` = targetes, `snow` =
  text, `slate` = text secundari. Res de `dark:` ni de blancs fixos fora dels trams de degradat.
- La foto de la portada té el fons blanc: en fosc va dins d'una targeta blanca arrodonida (`.hero-shot`).

## Pàgines

- `/[lang]` portada: lema → «Servicios» (`Help`, l'escaquer de cinc rajoles) → «Nuestras líneas»
  (`Lines`) → «Gestgroup en números» (`Numbers`) → «Servicio soporte» (`Support`, el ventall en SVG) →
  crida al diagnòstic → clients → entrevista → «Valor añadido» (`Value`).
- `/[lang]/gestcost`, `/gesthelp`, `/gestmanager`, `/gestworld` (`ServiceView`: rètol i text, foto amb la
  «G», tres punts), `/[lang]/quienes-somos` (`AboutView`: companyia, història, xifres, assessors),
  `/[lang]/diagnostico`, `/[lang]/contacto` (amb `#reunion`), i les tres legals, en castellà en tots els idiomes.
- `/[lang]/gestmentoring`, `/[lang]/empresa` i `/[lang]/casos/…` redirigeixen des de `next.config.ts`.
- **No hi ha pàgina de casos d'èxit**: no n'hi ha cap de publicat i no se n'inventen.
- `ServiceMark` (l'anell tenyit del color de cada servei, al diagnòstic, la reserva i el formulari) és
  proposta nostra, no un logotip oficial.
- El diagnòstic recomana Gestcost, GestHelp i GestManager; GestWorld no surt de cap pregunta.
- El selector d'idioma és `LanguageMenu`; un idioma nou s'afegeix a `locales` i `localeInfo`.

## SEO

- `src/lib/seo.ts` dona les metadades **senceres** de cada pàgina (`pageMetadata`): Next substitueix `alternates` i
  `openGraph` del layout, no els barreja. Una pàgina nova ha de passar per aquí; ho vigila `seo.test.ts` (idiomes,
  canònica, imatge, títols únics de fins a 60 caràcters i descripcions de fins a 160).
- Els títols diuen què busca la gent i són **proposta nostra**, sense dades de Search Console. L'H1 continua sent el lema.
- Els textos legals (en castellà a tots els idiomes) tenen per canònica la versió `/es`.
- Les adreces de la web vella són a `src/data/redirects.ts`. `/llms.txt` surt del diccionari.

## Pendent

- **Pas a gestgroup.es** (opció A: es queda a Vercel i ells canvien els DNS): com ho tenen ara, què demanar-los i la
  llista del dia del canvi, a `docs/llancament.md`.
- **«Resultados en cifras» (`Charts`, a la portada) porta DADES INVENTADES** (`t.charts`) i **la pàgina no ho
  diu**: l'usuari va demanar veure com quedarien els gràfics i va fer treure l'etiqueta «Datos de ejemplo»
  (14-12-2026). El 22-12-2026 va dir de desplegar-ho així a `gestgroup-web.vercel.app`, sense indexar, perquè
  Gestgroup ho vegi. **No pot passar a gestgroup.es així**: abans cal posar-hi xifres reals o treure la secció.
  Recorda-ho a l'usuari abans del canvi de domini.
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
- Si s'acaba incrustant el Bookings (o una analítica), cal refer la política de galetes i no carregar-lo fins que la
  persona hi estigui d'acord, com ja es fa amb el vídeo de YouTube.
- **El formulari** s'envia amb Resend (`src/lib/contact-mail.ts`; el proveïdor només a `src/lib/email/resend.ts`), des
  d'un domini verificat de Nertel (`nertel.ai`), cap a `gestgroup@gestgroup.es` (`MAIL_TO`, ho diu el briefing v2.1).
  Fins que no hi hagi `RESEND_API_KEY`, `MAIL_FROM` i `MAIL_TO` a Vercel, respon `delivered: false` i **la pantalla diu
  que no s'ha pogut enviar** i dona el telèfon: mai «Gracias» si no ha sortit cap correu. Porta un camp parany.
- **«Actualidad»** no és al menú ni al peu: aquest web no té notícies. S'ha de decidir amb Gestgroup.
- Tot el que s'ha de confirmar amb Gestgroup sobre la presentació: «Pendent de confirmar» de
  `docs/presentacio-2026-12.md`. L'avís legal l'han de revisar ells.

## Ja no és una demo

- Va ser una demo per a un lead amb el kit de Nertel (enllaç personal, pàgina de bloqueig i PostHog).
  Gestgroup l'ha acceptada (12-11-2026) i el kit s'ha tret sencer: res de `src/demo-kit`,
  `posthog-js` ni `demo:link`. No s'hi torna a posar.
- Públic a `gestgroup-web.vercel.app` des del 12-11-2026. Les variables de la demo i de PostHog s'han
  esborrat de Vercel: el projecte no en té cap.
- Sota el peu hi ha la franja «Web feta per Nertel» (`nertel-credit.ts`), com a les altres webs de
  clients. El `utm_source` surt de `NEXT_PUBLIC_SITE_URL`: canvia sol quan passi a `gestgroup.es`.
- El web no posa galetes pròpies. La política de galetes (`src/data/legal.ts`, 22-12-2026) explica les tres claus que
  desa al navegador i el vídeo de YouTube; una prova falla si el codi en desa una de nova sense dir-ho. Els textos
  legals els ha de revisar Gestgroup.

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
  - No hi ha promoció automàtica a `main`: es fa per avanç ràpid des de `developer` (`git push origin developer:main`,
    sense forçar), i producció es desplega amb la CLI **des de la branca `main` local** (`vercel link` i
    `vercel deploy --prod`; `ignoreCommand` mira la branca). `vercel link` afegeix línies a `.gitignore` i un
    `VERCEL_OIDC_TOKEN` a `.env.local`: es desfà després.
- **Previsualització del briefing v2.1: `gestgroup-v2.vercel.app`**, lligada a la branca
  `feat/briefing-v2.1` (11-12-2026), per ensenyar-la a Gestgroup. Perquè s'hi entri sense sessió es va
  desactivar la «Vercel Authentication» del projecte (ho va demanar l'usuari): **totes les
  previsualitzacions són públiques** per a qui en tingui l'enllaç. Quan el briefing es fusioni, es treu
  el domini i es torna a activar. El connector de Vercel no pot escriure al projecte: es fa amb la CLI.
- El web no s'indexa (`noindex`) mentre no sigui al domini del client (`SITE_INDEXABLE=true` ho obre).
