# Briefing de Gestgroup, versió 2.1 (desembre 2026)

Gestgroup ens va passar el document «Cambios en la web www.gestgroup.es · Briefing para el proveedor
web · Versión 2.1 · Diciembre 2026» l'11-12-2026. **Substitueix del tot la versió 2.0** i canvia què és
l'empresa a la web: deixa de presentar-se com a consultoria d'IT i passa a ser **només comunicacions
d'empresa**, amb tres línies de servei: Gestcost, GestHelp i GestMentoring.

Aquest fitxer és la transcripció del briefing. Els textos en castellà són **literals** («los textos
deben copiarse tal cual») i no s'amplien. El que hi hem afegit nosaltres és a
[Com encaixa amb el web d'ara](#com-encaixa-amb-el-web-dara) i a
[Pendent de confirmar](#pendent-de-confirmar-amb-gestgroup), i ho diu.

El briefing està escrit pensant en la web vella (pàgines `.php`). Les adreces que hi surten són les
seves; l'equivalència amb les rutes d'aquest web és a la taula de més avall.

No s'hi ha copiat el correu personal de qui porta l'agenda de reunions: el repositori és públic. És
al document original.

## Titulars de capçalera del document

- H1: «Gestores de tu tranquilidad en comunicaciones»
- H2: «Menos problemas más tranquilidad»

## 1. Objectiu

Gestgroup se centra exclusivament en les comunicacions d'empresa i ordena l'oferta en tres línies:
**Gestcost**, **GestHelp** i **GestMentoring**. El briefing recull tots els canvis: menú, URLs, textos
de cada pàgina, metadades SEO i ajustos tècnics.

### Regles editorials obligatòries

1. **Només comunicacions.** No hi poden sortir serveis d'IT general: lloc de treball, llicències,
   seguretat, impressió, tallafocs, núvol, automatització ni IA.
2. **Sense «ahorro» ni derivades** (ahorrar, ahorra, ahorre…) enlloc: textos, titulars, botons,
   imatges, textos alternatius, metadades, URLs ni noms de fitxer. Inclou el distintiu «33% de ahorro»
   i la secció «Ahorra en tus facturas».
3. **Sense «gratis», «gratuito», «sin coste» ni «sin compromiso».** Inclou el botó «Análisis gratuito».
4. **Sense anglicismes als textos visibles** (SLA, RFP, reporting, CTO, CIO, blog…). Única excepció: el
   nom GestMentoring.
5. **«Conectividad» o «comunicaciones»** en lloc de «voz, fijo y móvil» o «telecomunicaciones».
6. **Textos breus.** No s'hi afegeixen paràgrafs ni s'amplien els textos del document.

## 2. Resum de canvis

- Menú: reanomenar les entrades i canviar-ne l'ordre.
- GestMentoring: adreça nova, amb redirecció 301 des de `gestinnova.php`.
- Portada: substituir tots els blocs pels nous.
- Pàgines de servei: reescriure Gestcost, GestHelp i GestMentoring.
- Quiénes somos i Contacto: reescriure textos i ampliar el formulari.
- **Reserva de reunions de 20 minuts: és la crida a l'acció principal de tot el web.** Calendari de
  Microsoft Bookings del comercial, connectat al seu Outlook.
- Peu: enllaços nous, textos legals separats i copyright actualitzat.
- **Eliminar**: la secció «Cio as a Service», la secció «Ahorra en tus facturas», el botó «More
  Details», el distintiu «33% de ahorro», la xifra de facturació anual (1 M€) i qualsevol referència a
  serveis d'IT general.
- SEO: el meta title i la meta description indicats a cada pàgina.

## 3. Menú i URLs

| Ordre | Text al menú | URL (web vella) | Acció |
| --- | --- | --- | --- |
| 1 | Gestcost | `gestcost.php` | Reanomenar (abans «Gestor global») |
| 2 | GestHelp | `gesthelp.php` | Reanomenar (abans «Soporte») |
| 3 | GestMentoring | `gestmentoring.php` | URL nova. 301 des de `gestinnova.php` (abans «Mentoría») |
| 4 | Quiénes somos | `quienes-somos.php` | Reanomenar (abans «Compañía») |
| 5 | Actualidad | `blog.php` | Reanomenar (abans «Noticias»). Es manté la URL |
| Botó | Reserva 20 minutos | `contactar.php#reunion` | Canviar text i destí del botó destacat |

Indicació tècnica: actualitzar tots els enllaços interns que apuntin a `gestinnova.php` i revisar el
`sitemap.xml`.

## 4. Portada

- Meta title: `Gestgroup · Especialistas en comunicaciones de empresa`
- Meta description: `Negociamos con tus operadores, controlamos tus facturas y damos soporte 24/7 con respuesta en 20 minutos. Reserva 20 minutos con nosotros.`

### 4.1 Hero

- Titular: «Gestores de tranquilidad para tus comunicaciones»
- Subtítol: «Negociamos con tus operadores, controlamos tus facturas y resolvemos tus incidencias. Tú
  te dedicas a tu negocio.»
- Botó principal: «Reserva 20 minutos», cap a la reserva (`#reunion` de Contacte)
- Botó secundari: «Conoce nuestros servicios», cap a l'àncora `#servicios`

Indicació tècnica: fora les quatre targetes del hero vell (Análisis de facturas, distintiu 33%,
Gestión de costes i Soporte IT 24/7). Les substitueix el bloc 4.2.

### 4.2 Serveis (àncora `#servicios`)

Titular del bloc: «Tres formas de ayudarte»

| Targeta | Subtítol | Text | Enllaç |
| --- | --- | --- | --- |
| Gestcost | Eficiencia económica en las comunicaciones | Paga lo justo a tus operadores y mantenlo en el tiempo. | Ver Gestcost |
| GestHelp | Soporte de comunicaciones 24/7 | Respuesta en 20 minutos, cualquier día, a cualquier hora. | Ver GestHelp |
| GestMentoring | Tu técnico, tu próximo responsable de IT | Preparamos a tu equipo interno para que asuma el control. | Ver GestMentoring |

Línia sota les targetes: «Contrata cada servicio por separado o la línea completa.»

### 4.3 Per què Gestgroup

Titular: «Especialistas, no generalistas»

- **Solo comunicaciones.** Preferimos ser los mejores en una cosa.
- **De tu lado.** Defendemos tus intereses ante los operadores.
- **Siempre disponibles.** 24/7, los 365 días del año, respuesta en 20 minutos.
- **A tu medida.** Contratas solo lo que necesitas.

### 4.4 Xifres clau

| Xifra | Text sota la xifra |
| --- | --- |
| +25 | años en comunicaciones de empresa |
| +100 | clientes |
| 33 % | reducción media del gasto en comunicaciones |
| 20 min | tiempo máximo de respuesta, 24/7 |

Indicació tècnica: substitueix el bloc de xifres actual. Fora la xifra «1 M€ de facturación en el
último año».

### 4.5 Com comencem

Titular: «20 minutos para saber qué te podemos aportar»

1. Reserva una reunión de 20 minutos en nuestra agenda.
2. Respondes a 2 o 3 preguntas: cuántos servicios o usuarios tienes y cuánto pagas, aproximadamente.
3. Sales con un precio orientativo en la misma reunión.

Botó: «Reserva 20 minutos»

### 4.6 Clients

Titular: «Empresas que ya confían en nosotros»

Indicació tècnica: mantenir el carrusel de logos sense canvis.

### 4.7 Tancament

- Titular: «¿Hablamos 20 minutos?»
- Text: «Te decimos, con datos, qué podemos mejorar en tus comunicaciones.»
- Botó: «Reserva 20 minutos»

## 5. Gestcost

- Meta title: `Gestcost · Eficiencia económica en las comunicaciones | Gestgroup`
- Meta description: `Negociación con operadores, gestión de facturas y revisión de tarifas para que tu empresa pague lo justo por su conectividad.`

**Hero**

- Titular: «Paga lo justo por tu conectividad»
- Subtítol: «Negociamos, revisamos y controlamos lo que pagas a tus operadores.»
- Botó: «Reserva 20 minutos»

**Serveis**

- **Negociación con operadores.** Conseguimos las mejores condiciones cuando vence tu contrato.
- **Gestión de facturas.** Revisamos tus facturas cada día y cada mes. Ningún error se queda sin
  reclamar.
- **Eficiencia económica.** En 2 o 3 meses revisamos tus facturas y detectamos dónde mejorar tus
  tarifas.

Línia sota els serveis: «Cada servicio se puede contratar por separado o en conjunto.»

**Qué obtienes**

- Una factura que entiendes y controlas.
- Contratos ajustados a tu uso real.
- Un único interlocutor ante el operador.

**Honorarios vinculados a resultados**

Si tu empresa no gana, nosotros tampoco.

**Tancament**

- Titular: «¿Cuánto estás pagando de más?»
- Botó: «Reserva 20 minutos»

## 6. GestHelp

- Meta title: `GestHelp · Soporte de comunicaciones 24/7 | Gestgroup`
- Meta description: `Soporte de líneas, dispositivos y operadores 24/7, con respuesta en un máximo de 20 minutos.`

**Hero**

- Titular: «Tus comunicaciones, siempre funcionando»
- Subtítol: «Soporte 24/7 con respuesta en un máximo de 20 minutos.»
- Botó: «Reserva 20 minutos»

**Serveis**

- **Soporte 24/7.** Resolvemos las incidencias de tus líneas, dispositivos y conectividad, los 365
  días del año. Respuesta garantizada en 20 minutos.
- **Gestión con el operador.** Altas, bajas, cambios, terminales y reclamaciones: hablamos con el
  operador por ti.
- **Orden en tu soporte.** Si la gestión de incidencias es un caos, la ordenamos.

**Por qué GestHelp**

- Respuesta en 20 minutos, por escrito.
- Sin contratar ni formar personal.
- Adaptado a tu número de usuarios.
- Y, como consecuencia, una factura más eficiente.

Indicació tècnica: fora el bloc «Modalidades» i tot el contingut de suport al lloc de treball,
projectes IT i automatització. **No es publiquen preus enlloc del web.**

**Tancament**

- Titular: «Deja el soporte en buenas manos»
- Botó: «Reserva 20 minutos»

## 7. GestMentoring

- Meta title: `GestMentoring · Formamos a tu próximo responsable de IT | Gestgroup`
- Meta description: `Acompañamos a tu técnico de IT hasta que pueda asumir la responsabilidad de IT de tu empresa.`

Indicació tècnica: pàgina nova que substitueix `gestinnova.php` (redirecció 301).

**Hero**

- Titular: «Tu próximo responsable de IT ya trabaja contigo»
- Subtítol: «Acompañamos a tu técnico hasta que pueda asumir el rol.»
- Botó: «Reserva 20 minutos»

**Para quién es**

- Empresas con un técnico de IT con potencial.
- Empresas que prefieren formar talento interno antes que contratar fuera.

**Qué aporta**

- Tu técnico aprende a gestionar proveedores, presupuestos y prioridades.
- Habla el idioma de la dirección.
- Tu empresa gana un responsable que ya conoce el negocio.

**Cómo funciona**

Programa individual, sesiones semanales, principalmente en línea.

Indicació tècnica: **no es publica cap import ni cap durada.**

**Tancament**

- Titular: «Invierte en quien ya conoce tu negocio»
- Botó: «Reserva 20 minutos»

## 8. Quiénes somos

- Meta title: `Quiénes somos | Gestgroup`
- Meta description: `Especialistas en comunicaciones de empresa desde 2010. Más de 100 clientes. Gestcost, GestHelp y GestMentoring.`

**Hero**: «Especialistas en comunicaciones de empresa»

**Text principal**

> Desde 2010 ayudamos a las empresas a pagar lo justo por sus comunicaciones y a que siempre
> funcionen.
>
> Nacimos como Gestcost y crecimos con nuestros clientes, de la pequeña empresa a la multinacional.
> Hoy somos Gestgroup: gestores de tranquilidad para tus comunicaciones.

**Cómo trabajamos**

- **Transparencia.** Datos claros y sin letra pequeña.
- **Un interlocutor.** Alguien que conoce tu empresa.
- **Compromiso con el resultado.** Si tu empresa gana, nosotros también.

**Trayectoria** (línia de temps)

| Any | Fita |
| --- | --- |
| 2010 | Nace Gestcost. |
| 2012 | Empezamos a gestionar el soporte de comunicaciones. |
| 2015 | Grandes clientes y proyectos internacionales. |
| 2022 | Nace Gestgroup. |
| 2026 | Nos centramos solo en comunicaciones. |

**Cifras**: +25 años · +100 clientes · España, Andorra y Portugal

## 9. Contacte

- Meta title: `Contacto · Reserva 20 minutos | Gestgroup`
- Meta description: `Reserva una reunión de 20 minutos o escríbenos. Gestgroup, Girona. 931 156 344.`
- Titular: «Hablemos 20 minutos»
- Text: «Reserva una reunión en nuestra agenda o escríbenos.»

### 9.1 Reserva una reunió (àncora `#reunion`)

És la zona principal de la pàgina i va **damunt del formulari**. El visitant reserva directament una
reunió de 20 minuts amb el responsable comercial, i la reserva queda al seu calendari d'Outlook.

- Titular: «Reserva 20 minutos con nosotros»
- Text: «Elige el día y la hora. En 20 minutos sabrás qué te podemos aportar y con qué precio
  orientativo. Recibirás la confirmación por email con el enlace a la videollamada.»
- Botó (versió mòbil): «Ver disponibilidad»

Indicacions tècniques:

- Gestgroup ens passarà el codi d'inserció (iframe) de la seva pàgina de **Microsoft Bookings**,
  connectada al calendari d'Outlook del comercial, amb cites de 20 minuts. A l'escriptori, el
  calendari va a amplada completa. Al mòbil, si l'iframe no es veu bé, es mostra el botó «Ver
  disponibilidad», que obre la pàgina de Bookings en una pestanya nova. **No es desenvolupa cap
  sistema de reserves propi.**
- Tots els botons «Reserva 20 minutos» del web porten a aquesta àncora.
- El calendari incrustat és un servei de Microsoft: ha de quedar reflectit a la política de galetes i
  al bàner de consentiment.

### 9.2 Formulari

| Camp | Tipus | Obligatori |
| --- | --- | --- |
| Nombre | Text | Sí |
| Empresa | Text | Sí |
| Cargo | Text | No |
| Email | Correu | Sí |
| Teléfono | Telèfon | Sí |
| Nº aproximado de líneas o usuarios | Número | No |
| Servicio de interés | Desplegable: Gestcost / GestHelp / GestMentoring / No lo sé aún | Sí |
| Mensaje | Text llarg | No |
| Acepto la política de privacidad | Casella amb enllaç a la política | Sí |

Botó: «Enviar»

Indicació tècnica: les sol·licituds han d'arribar a `gestgroup@gestgroup.es`. Missatge de confirmació
després d'enviar: «Gracias. Hemos recibido tu solicitud y te contactaremos en menos de 24 horas
laborables.»

### 9.3 Dades de contacte

- gestgroup@gestgroup.es
- 931 156 344
- Carrer del Mestre Francesc Civil, 8, Bajos, 17005 Girona

## 10. Peu (totes les pàgines)

| Columna | Contingut |
| --- | --- |
| Marca | Gestgroup · Especialistas en comunicaciones de empresa |
| Servicios | Gestcost · GestHelp · GestMentoring (amb enllaç a cada pàgina) |
| Empresa | Quiénes somos · Actualidad · Contacto |
| Contacto | gestgroup@gestgroup.es · 931 156 344 · Carrer del Mestre Francesc Civil, 8, Bajos, 17005 Girona |
| Legal | Aviso legal · Política de privacidad · Política de cookies (tres enllaços separats) |
| Copyright | © 2026 Gestgroup. Todos los derechos reservados. |

## 11. Llista de lliurament

Abans de publicar hem de confirmar cada punt:

- [ ] Cerca a tot el lloc (textos, alt, metadades, noms d'imatge i PDF enllaçats) sense cap resultat
      de: `ahorr`, `gratu`, `telecomunicaciones`, `puesto de trabajo`, `SLA`, `RFP` i les sigles `CTO`
      i `CIO`.
- [ ] Menú amb l'ordre i els noms nous a totes les pàgines, també al mòbil.
- [ ] Redirecció 301 de `gestinnova.php` a la pàgina de GestMentoring.
- [ ] Tots els botons «Reserva 20 minutos» porten a la reserva.
- [ ] Cap enllaç trencat ni cap botó que apunti a `#`.
- [ ] Meta title i meta description a les sis pàgines.
- [ ] Formulari provat: arriba a `gestgroup@gestgroup.es` i mostra el missatge de confirmació.
- [ ] Reserva de prova feta des del web: surt al calendari d'Outlook del comercial, dura 20 minuts i
      arriba la confirmació per correu.
- [ ] Peu actualitzat a totes les pàgines.
- [ ] Revisió visual a escriptori, tauleta i mòbil.
- [ ] Enllaç de previsualització enviat a Gestgroup perquè el validi abans de publicar.

---

## Com encaixa amb el web d'ara

Això no és del briefing: és la nostra lectura de què toca a aquest repositori. **Encara no s'ha
aplicat res**; el web continua com el va acceptar Gestgroup el 12-11-2026.

### Adreces

| Briefing (web vella) | Aquí | Estat |
| --- | --- | --- |
| `index.php` | `/[lang]` | Existeix; s'ha de refer |
| `gestcost.php` | `/[lang]/gestcost` | No existeix |
| `gesthelp.php` | `/[lang]/gesthelp` | No existeix |
| `gestmentoring.php` | `/[lang]/gestmentoring` | No existeix |
| `quienes-somos.php` | `/[lang]/empresa` | Existeix; reescriure (i decidir si canvia de ruta) |
| `blog.php` («Actualidad») | — | No n'hi ha; només el cas `/[lang]/casos/mdm-intune-samsung` |
| `contactar.php#reunion` | secció de contacte de la portada | No hi ha pàgina de contacte pròpia |

Les redireccions de les adreces `.php` velles són a la PR #5 (`feat/go-live-prep`, en esborrany):
caldrà afegir-hi `gestinnova.php` i apuntar-les a les rutes noves.

### El que xoca amb el que hi ha

- **Posicionament.** El web presenta Gestgroup com a consultoria d'IT (CIO as a Service, LeanIT +
  Kaizen, llicències, programari i maquinari). Tot això cau.
- **Acció principal.** Ara és «demanar l'anàlisi gratuïta». Passa a ser «Reserva 20 minutos», i
  «gratuito» queda prohibit.
- **Escenes.** `Areas` (Gestor Global, l'esquema CIO amb sis àrees) i `Services` («Qué hacemos») no
  tenen lloc al guió nou tal com són. La factura (`InvoiceScene`) baixa un 30% i gira al voltant de
  l'estalvi: la xifra del briefing és 33 % i la paraula «ahorro» no pot sortir. El dial del mètode
  (`CycleScene`) i el segell «Bajo control» del hero no surten al briefing.
- **Xifres.** Les noves són quatre i fixes (4.4).
- **Cas MDM / Intune / Samsung.** És gestió de dispositius: s'ha de preguntar si compta com a
  comunicacions o és «IT general».
- **Formulari.** Guanya camps (càrrec, línies o usuaris, servei d'interès, casella de privacitat) i ja
  té destinació: `gestgroup@gestgroup.es`. Això tanca el «Pendent» del `CLAUDE.md`; l'enviament amb
  Resend és a la PR #5.
- **Legals.** El briefing vol tres enllaços (avís legal, privacitat, galetes). La PR #5 treu l'avís
  legal perquè la seva web no en té: s'ha de resoldre abans de fusionar-la.
- **Galetes.** Fins ara el web no en feia servir. Amb Microsoft Bookings incrustat n'hi haurà de
  tercers: política de galetes i consentiment.
- **Català.** El briefing només porta els textos en castellà.

## Pendent de confirmar amb Gestgroup

- **El titular.** La capçalera del document diu «Gestores de tu tranquilidad en comunicaciones» i el
  hero (4.1), «Gestores de tranquilidad para tus comunicaciones». Quin és el bo?
- **«+25 años en comunicaciones de empresa» i «Desde 2010».** Del 2010 al 2026 en fan setze. A la web
  vella els vint-i-cinc eren l'experiència de l'equip, no l'edat de l'empresa (`docs/fonts.md`); ara
  la frase diu una altra cosa.
- **La versió en català.** La volen mantenir? Si sí, qui en valida la traducció, si els textos «se
  copian tal cual»?
- **«Actualidad».** Aquest web no té bloc. S'hi porten les notícies de la web vella, o l'entrada del
  menú espera?
- **El cas MDM / Intune / Samsung**: es queda?
- **L'avís legal**: no en tenen. Qui el redacta?
- **El codi d'inserció de Microsoft Bookings**, que ens han de passar.
- **Les escenes animades** (factura, mètode, pila de factures del hero) no surten al briefing, que
  està escrit sobre la web vella. Les volen conservar adaptades, o el web ha de seguir el guió bloc
  per bloc?
