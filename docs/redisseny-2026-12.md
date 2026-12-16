# Redisseny de desembre de 2026: context, guia i què necessitem

L'11-12-2026 Gestgroup va demanar un canvi de paradigma i de disseny del web i ens va passar quatre
fitxers i un vídeo. Aquest document en desa el context, proposa què fer-ne i llista què ens han de
passar ells. El guió de textos continua sent `docs/briefing-v2.1.md`; l'aspecte, `docs/direccio-visual.md`.

Els originals són a `_source/2026-12-redisseny/` (fora del repositori, que és públic). No s'hi ha copiat
cap correu ni telèfon personal dels que surten a les presentacions.

## 1. El material

| Fitxer | Què és | Què en fem |
| --- | --- | --- |
| `Gestgroup_Briefing_Web_v2.1.docx` | El guió de textos, pàgina per pàgina | Mana sobre el contingut. Transcrit a `docs/briefing-v2.1.md` |
| `Gestgroup_modelo-paginas.pptx` (6 diapositives) | **El disseny que volen**: maquetes de pàgina | Mana sobre l'aspecte. Descrit a `docs/direccio-visual.md` |
| `Gestgroup_Plantilla_Estandar.pptx` (5 diapositives) | La plantilla corporativa de presentacions | D'aquí surt el logotip original. Les etiquetes i els noms que hi surten són vells |
| `Gestgroup_Quienes_Somos_3.0.pdf` | La presentació corporativa d'abans | Només context: parla de consultoria d'IT i d'estalvi, que el briefing prohibeix |
| Vídeo (YouTube `zGlUmBO57xs`, 73 min) | Entrevista al fundador en un pòdcast de negocis | Explica el **perquè** del canvi de paradigma |

### El model de pàgines

Fons clar (blanc cap a gris pàl·lid) amb cercles suaus; taques amb el degradat del logotip (cel, violeta,
magenta); fotos en cercle amb vora blanca i un anell taronja discontinu; el titular de bloc en una placa
magenta; targetes de color pla (blau, violeta) amb un número (01-04) en un cercle de vora blanca; una
franja de degradat amb xifres grans; discos blancs amb un anell que s'omple; llistes amb un vist taronja;
una cita dins d'un rètol de degradat amb una «G» grisa de fons. Lletra Poppins (SemiBold i Light).
Colors: `#00B3FF`, `#7B65E8`, `#FFAD20`, `#2C3138`, `#757070`.

Els textos del model són de farciment (lorem ipsum, «Euros de ahorro», «Reforzamos la gestión de su
empresa»): **no són contingut** i alguns xoquen amb el briefing.

### El que contradiu el briefing (i per tant no es fa servir)

- La presentació «Quiénes somos 3.0» presenta Gestgroup com a consultoria d'IT, amb «30 % de ahorro»,
  26 empleats, més de 100 clients, una cronologia 2010-2022 i els noms Gest Manager, Gest Cost, Gest
  Help i GestWorld. La plantilla hi afegeix «Gest-Learn» i les etiquetes «Negociación / Ahorro /
  Reporting / Soporte».
- El briefing v2.1 és posterior i diu el contrari: només comunicacions, tres línies (Gestcost, GestHelp,
  GestMentoring), ni «ahorro» ni anglicismes. **Mana el briefing.**

## 2. Per què canvien de paradigma (el vídeo)

L'enllaç que ens van passar apunta cap al minut 29; el tram que més toca el web és entre els minuts 29 i
35. El que en surt, resumit:

- **El valor no és l'estalvi, és el servei.** El que venen és temps de resposta i tranquil·litat;
  l'estalvi «ja vindrà». Per això el briefing prohibeix la paraula.
- **El fullet de l'«estudi gratuït» va ser un error** (cap al minut 32-34): atreia qui buscava preu, no
  qui valorava el servei. Per això tampoc hi pot haver «gratis» ni «sin compromiso».
- **Escoltar abans de vendre**: la reunió comença amb preguntes obertes («¿qué te preocupa?») i ells
  parlen poc. La reunió de 20 minuts del web és això.
- **Els clients els tracten com a equip intern** i s'hi queden molts anys. És la prova més forta que
  tenen i avui el web no l'ensenya.
- **L'origen**: el 2009 el fundador deixa un distribuïdor d'operador per posar-se «al costat del
  client», i comença sol amb Gestcost. Avui són tres socis: direcció comercial i financera, direcció
  tècnica, i atenció al client i màrqueting.
- **GestMentoring** neix de fer de responsable de tecnologia extern durant un temps acotat i deixar
  l'equip del client preparat.
- **Saber dir que no** i mirar la rendibilitat client per client: no volen volum, volen encaix.
- Prefereix **vendre en persona**: el web no ha de tancar res, ha de portar a la conversa.

Xifres que diu al vídeo i **no són al briefing** (no es publiquen fins que les confirmin): satisfacció
del 98,5 %, el 95 % dels clients des de fa onze o dotze anys, resposta en 10 minuts (el briefing en diu
20), i el cost de la mentoria comparat amb el d'un responsable en plantilla.

## 3. Guia d'implementació

Per fases, cadascuna amb la seva branca i la seva PR. Producció no es toca fins que ho diguin.

1. **Portada amb el llenguatge del model** (fet, branca `feat/redesign-model-pages`). Tema clar per
   defecte, Poppins, logotip original, composició del hero amb foto en cercle, placa magenta, targetes de
   color numerades, franja de xifres amb anells, i l'escena dels 20 minuts.
2. **Pàgines de servei i «Quiénes somos» amb el mateix llenguatge.** Ara hereten colors i lletra però
   conserven la maqueta d'abans. `ServiceView` pinta blocs (`cards`, `list`, `statement`): cal vestir
   cada tipus de bloc amb la peça del model que li toca (targetes numerades, llista amb vistos, rètol de
   degradat).
3. **La reserva de debò.** Incrustar el Microsoft Bookings (`NEXT_PUBLIC_BOOKINGS_URL`) i actualitzar la
   política de galetes.
4. **El formulari que arriba.** La PR #5 (enviament amb Resend a la bústia general) ja manté l'avís
   legal; falta la clau de Resend i confirmar la bústia.
5. **Fotos pròpies.** Substituir les del model pel que ens passin (equip, oficina).
6. **Sortida al domini**: redireccions de les adreces `.php` velles una per una, SEO i GEO segons
   `nertel-seo`, `og:image`, i obrir la indexació.

### Funcions que proposem

Ordenades pel que creiem que els ajuda més. Són propostes: cap es fa sense el seu sí, i cap pot portar
text que no sigui seu.

| Funció | Per què | Què cal |
| --- | --- | --- |
| **Una pregunta abans de reservar** («¿Qué te preocupa de tus comunicaciones?») | És com comencen les reunions segons el vídeo; el comercial hi arriba sabent de què parlar | Bookings admet preguntes pròpies: es configura al seu compte, no al web |
| **Prova de clients** al costat de cada servei: una frase d'un client amb nom i empresa | «Ens tracten com a equip intern» és el seu millor argument i ara no es veu | Dues o tres cites amb permís escrit |
| **Xifres de fidelitat** a la franja de xifres | Diuen més que «+100 empreses» | Que confirmin les del vídeo i com es mesuren |
| **L'entrevista a «Quiénes somos»** | Explica l'origen millor que cap text nostre | Permís seu i del pòdcast. Vídeo de tercers incrustat: s'ha de dir a la política de galetes |
| **L'equip amb cara** (els tres socis) | Venen confiança i tracte personal | Fotos i el càrrec tal com el vulguin escrit |
| **Contacte ràpid al mòbil** (trucar amb un toc) | Al mòbil, la reunió de 20 minuts competeix amb una trucada | Res; només decidir si el volen |
| **«Actualidad»** | És al menú del briefing, però el web no té notícies | Decidir: portar les de la web vella, o treure l'entrada |

El que **no** proposem: calculadores o simuladors d'estalvi, xat automàtic, preus ni cap sistema de
reserves propi. Van contra el briefing o contra el que expliquen al vídeo.

## 4. Què necessitem de Gestgroup

**Per publicar**

1. L'enllaç o el codi d'inserció del **Microsoft Bookings**.
2. Confirmar que el formulari ha d'arribar a la bústia general, i qui el respon.
3. **L'avís legal** (no en tenen) i la revisió de privacitat i galetes.
4. Accés a les **DNS** de gestgroup.es, o qui les porta.

**Per al disseny**

5. **Logotip en vectorial** (SVG o AI), sencer i només la marca. Ara fem servir el PNG de la plantilla.
6. **D'on surten les dues fotos del model** i si en tenen llicència per al web. Si no, les canviem.
7. **Fotos pròpies**: els tres socis, l'equip i l'oficina.
8. Confirmar que el model de pàgines és la referència també per a les pàgines interiors.

**De contingut**

9. Quin **titular** és el bo (el document en porta dos).
10. **«+25 años»** al costat de **«Desde 2010»**: què compten els vint-i-cinc.
11. La versió en **català**: la volen? Qui la valida?
12. Si les xifres del vídeo es poden publicar, i si la resposta és en **10 o en 20 minuts**.
13. Cites de clients amb permís, si volen la prova de clients.
14. «Actualidad» i el cas MDM: es queden?

## 5. Segona volta (11-12-2026, després de mirar-la en local)

L'usuari la va trobar «neutra», no hi veia moviment i hi va marcar errors. Decisions:

- **Més presència.** Moviment que es veu sense tocar res (les taques respiren, l'anell gira a poc a poc,
  la foto entra), entrades lligades al scroll més marcades (les targetes arriben en ventall), una barra
  de progrés sota la capçalera, color de fons difuminat a la primera pantalla i **una escena fosca**
  (`.scene-dark`) per a «Cómo empezamos», que trenca el ritme clar.
- **Les rodones ja no es tallen**: les seccions retallen només de costat (`overflow-x-clip`).
- **Fora el tancament de la portada** («¿Hablamos 20 minutos?», briefing 4.7): repetia la crida de «Cómo
  empezamos». A «Quiénes somos» es manté.
- **La pàgina de reunions té un sol titular** («Reserva 20 minutos con nosotros»). «Hablemos 20 minutos»
  i la seva frase s'han tret dels diccionaris. **S'aparta del briefing (apartat 9)**: s'ha de dir a
  Gestgroup.
- **Francès i anglès**, i el selector d'idioma amb bandera. Són traducció nostra, com el català, i
  Gestgroup les ha de validar. Dubtes de traducció: «Eficiencia económica» és «Efficacité financière» (per
  esquivar «économ-») i «Cost efficiency»; el titular en anglès és «Managing peace of mind for your
  communications». Les pàgines legals continuen en castellà en tots els idiomes.

### Què cal per connectar Microsoft Bookings

És el que demana el briefing (apartat 9.1): el calendari del comercial, connectat al seu Outlook. **No
sabem si ja el tenen muntat**: el briefing el dona per fet però no en porta l'enllaç.

1. Un compte de Microsoft 365 amb Bookings (ve inclòs als plans Business; s'ha de comprovar el seu).
2. Una **pàgina de reserves compartida** amb un sol servei de 20 minuts per videotrucada (Teams) i el
   comercial com a personal. La pàgina personal («Bookings with me») no es pot incrustar bé: millor la
   compartida. *Això ho recordem així; s'ha de confirmar a la documentació de Microsoft en fer-ho.*
3. Publicar-la i passar-nos l'adreça. Va a `NEXT_PUBLIC_BOOKINGS_URL` (Vercel) i el web ja la incrusta.
4. Opcional: les preguntes pròpies del formulari de reserva («¿Qué te preocupa…?»).
5. Nosaltres: actualitzar la política de galetes (servei de Microsoft incrustat).

### Funcions per construir (propostes; cap està feta)

1. **Avís de venciment de contracte.** El briefing diu que negocien «cuando vence tu contrato». Un
   formulari de tres camps (operador, data de venciment, correu) i Gestgroup rep l'avís uns mesos abans.
   Capta empreses que avui no tenen cap urgència. Cal: on es desen les dades (base de dades) i text legal.
2. **Diagnòstic en cinc preguntes.** Un qüestionari curt sobre les comunicacions de l'empresa que acaba
   en la reserva, amb les respostes ja enviades al comercial. Cal: que Gestgroup escrigui les preguntes.
3. **Puja la teva factura abans de la reunió.** Qui reserva pot adjuntar una factura perquè el comercial
   hi arribi amb dades. Cal: emmagatzematge privat i consentiment.
4. **Agent de veu d'incidències** (el fem nosaltres amb ElevenLabs): atén la trucada a qualsevol hora,
   obre la incidència i avisa el tècnic. Encaixa amb «soporte 24/7» i és on Nertel hi aporta més.
5. **Àrea de client**: estat de les incidències i les factures revisades. És la més gran; només si la volen.
6. **Casos d'èxit**: una pàgina per cas (problema, què es va fer, resultat) amb el logo del client. Cal
   material seu: no en tenim cap de comunicacions (el d'abans era de gestió de dispositius).
7. **L'equip a «Quiénes somos»**: fotos i càrrecs dels tres socis. No en tenim cap foto.

## 6. Tercera volta (11-12-2026): diagnòstic, «Quiénes somos» i l'entrevista

L'usuari va demanar: fer el diagnòstic, tornar «Cómo empezamos» al tema clar (l'havíem fet fosca a la
segona volta per donar contrast i no li va agradar), refer «Quiénes somos» perquè s'hi vegi qui són, i
casos d'èxit «com el vídeo de YouTube», buscant informació a internet.

### Què s'ha trobat buscant

- **No hi ha casos d'èxit publicats enlloc**: ni a gestgroup.es, ni a gestcost.com, ni ressenyes, ni
  premsa. Només fitxes de directori, LinkedIn i el pòdcast. Per tant **no s'ha fet cap pàgina de casos**:
  inventar-ne seria mentir en nom del client. La prova que sí que hi ha (i s'ha fet servir) és l'entrevista.
- **gestgroup.es/quienes-somos.php**: l'única foto real és el retrat de l'Albert Giró (ja el teníem,
  `albert-giro.webp`); la resta són de banc d'imatges. Hi ha un text seu en primera persona sobre com va
  començar el 2010; la segona meitat parla d'ampliar cap a IT i no es fa servir.
- **`Gestgroup_Quienes_Somos_3.0.pdf`**: porta dos retrats (pàgina de contacte, «ALBERT & CRISTIAN»),
  sense càrrecs. Són `equipo-albert.webp` i `equipo-cristian.webp`.
- **LinkedIn** (es.linkedin.com/company/gestgroup): empresa del 2010, l'Albert Giró com a responsable i
  un Cristian Borrego a l'equip. D'aquí surt el segon cognom.
- **El vídeo**: l'Albert porta la part comercial, en Cristian l'atenció al client i en Paco la tècnica.
  D'aquí surten els càrrecs. D'en Paco no tenim foto ni cognom, i no surt al web.

### Què s'ha fet

| Bloc | On | D'on surt |
|---|---|---|
| Diagnòstic de cinc preguntes | `/[lang]/diagnostico`, crida a la portada sota els serveis, enllaç al peu | Preguntes i criteri **nostres**, a partir dels tres serveis del briefing (`src/lib/diagnosis.ts`) |
| Retrat del fundador a la capçalera de «Quiénes somos» | `AboutView` | La seva web |
| Cita del fundador | `people.quote` | La seva web, retallada abans de la part d'IT i amb la puntuació polida |
| «Quién te atiende» (dos retrats) | `people.items` | PDF corporatiu (fotos), LinkedIn i el vídeo (cognom i càrrecs) |
| Entrevista | «Quiénes somos» i final de la portada (`Interview`) | El pòdcast «Gana & Sé Feliz» (YouTube `zGlUmBO57xs`), des del minut 29, que és on apuntava el seu enllaç |

El diagnòstic no desa ni envia res: el resultat es calcula al navegador. «Enviar mis respuestas» deixa el
resum a `sessionStorage` (`gg-diagnostico`) i el formulari de contacte el posa al missatge. L'entrevista
no carrega res de YouTube fins que es prem (cartell nostre; reproductor de `youtube-nocookie.com`).

### Què s'ha de confirmar amb Gestgroup (afegit a la llista de l'apartat 4)

1. Que el segon retrat és en **Cristian Borrego** i que els càrrecs són «Fundador» i «Atención al
   cliente». Hem evitat «CEO» perquè el briefing no vol anglicismes.
2. Si hi ha de sortir **en Paco** (i la seva foto), i fotos de més resolució de tots tres: el retrat de
   la capçalera fa 350 × 525 px.
3. Que els va bé la **cita** tal com queda, i que la podem traduir.
4. **Permís** per incrustar l'entrevista (seu i del pòdcast), i si volen que comenci al minut 29.
5. Les **cinc preguntes del diagnòstic**, les opcions i quin servei recomana cada resposta.
6. **Casos reals**: client, problema, què es va fer i resultat (sense imports: el briefing no en vol).
7. Dir-los que el diagnòstic, la crida de la portada, la cita, l'equip i l'entrevista **no són al
   briefing**.

Nosaltres, quan es publiqui: la política de galetes ha de dir que hi ha un vídeo de YouTube incrustat
(és text legal seu, no l'hem tocat).

## 7. Quarta volta (11-12-2026): les tres pàgines de servei

L'usuari va trobar «horrible» el disseny de Gestcost, GestHelp i GestMentoring (encara tenien la maqueta
d'abans) i va demanar animació de scroll i una «anatomia». S'ha refet `ServiceView` sense tocar cap text:

- **Capçalera** com la de la portada: foto en cercle, disc de degradat i anell, amb l'etiqueta del servei
  del seu color.
- **Anatomia**: el bloc de tres punts de cada pàgina («Servicios» a Gestcost i GestHelp, «Qué aporta» a
  GestMentoring) és una secció fixa amb un dibuix en tres peces que el scroll va encaixant: una factura
  (qui la cobra, què s'hi cobra, el que queda controlat), un mòbil (l'anell de les 24 hores, el senyal de
  l'operador, les incidències que es posen en ordre) i tres graons (del tècnic al responsable). Els
  dibuixos són nostres i no porten xifres ni imports.
- **Llistes** («Qué obtienes», «Por qué GestHelp», «Para quién es»): files amb el vist taronja que entren
  de costat. **La frase gran** («Si tu empresa no gana…», «Programa individual…») s'acosta en entrar.
- **Les altres dues línies** al final, amb els textos de les targetes de la portada i la frase «Contrata
  cada servicio por separado o la línea completa» (briefing 4.2). Aquest bloc no és al briefing de les
  pàgines de servei: s'ha de dir a Gestgroup.

Les tres fotos continuen sent les de la seva web vella (banc d'imatges): convé canviar-les per seves.

## 8. Cinquena volta (11-12-2026): final del diagnòstic, contacte i formulari

L'usuari no va trobar clar el final del diagnòstic (dues targetes de color i tres botons iguals) i va
trobar «horribles» la pàgina de contacte i el formulari. També va preguntar si valia la pena un logotip
per servei, com el de Gestgroup amb altres colors.

- **Resultat del diagnòstic**: cada servei recomanat és una fila amb la seva marca, el nom, el subtítol,
  la frase de la targeta de la portada i **les respostes de l'usuari que l'han fet sortir** (`reasons`,
  amb prova). A sota, un sol rètol amb l'acció principal («Reserva 20 minutos») i la secundària («Enviar
  mis respuestas»); «Repetir» passa a ser un enllaç discret.
- **Contacte**: el titular de la reserva amb el telèfon, el correu i l'adreça al costat, en tres
  targetes; l'avís del calendari pendent és una franja, no un requadre buit; el formulari va sol a sota.
- **Formulari**: camps més alts amb focus i error visibles, i «Servicio de interés» ja no és un
  desplegable sinó quatre opcions a la vista (els tres serveis i «No lo sé aún»). Els camps, l'ordre i
  els textos són els del briefing (9.2); `serviceChoose` («Elige una opción») ja no es pinta.
- **Marca per servei** (`ServiceMark`): l'anell del logotip tenyit de blau (Gestcost), lila (GestHelp) i
  magenta (GestMentoring). Es fa servir petita: a l'etiqueta de cada pàgina de servei, al resultat del
  diagnòstic i al formulari. **És una proposta nostra, no un logotip oficial**: modificar el logotip d'un
  client és decisió seva, i s'ha de fer amb el vectorial original (el nostre anell és redibuixat). S'ha
  de preguntar a Gestgroup abans de fer-la servir fora del web o de donar-li més pes.
