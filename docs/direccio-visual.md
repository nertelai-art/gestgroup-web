> **Superat el 14-12-2026.** Gestgroup va dir que aquest model era «el de las plantillas del principio» i va
> passar la presentació amb el format bo. El que val ara és a `docs/presentacio-2026-12.md` i a l'apartat
> «Aspecte» del `CLAUDE.md`. Això es queda com a història.

# Direcció visual

Des de l'11-12-2026 l'aspecte surt del **model de pàgines** que ens va passar Gestgroup
(`Gestgroup_modelo-paginas.pptx`; context a `docs/redisseny-2026-12.md`). La direcció d'abans (fons blau
nit, Montserrat, la pila de factures) és a l'historial de git, abans de `feat/redesign-model-pages`.

Cinc decisions, cadascuna amb d'on ve:

1. **Fons clar (#f6f7fa) amb targetes blanques i tinta #2c3138.** És el fons del model (blanc cap a gris
   pàl·lid) i el seu gris de text. El tema clar és el de sortida, sigui quin sigui el del sistema; el
   fosc (blau nit, el d'abans) només s'activa amb el botó de la capçalera.
2. **Accent: el degradat del logotip** (cel #3593cb → violeta #7b65e8 → magenta #b00080), que al model
   omple les taques, la franja de xifres i el rètol de la cita. El **taronja #ffad20** del model va als
   anells discontinus i als vistos, i enlloc més. Les tres targetes de servei porten un color pla
   cadascuna (blau, violeta, magenta), com les targetes numerades del model.
3. **Lletra: Poppins**, 700 als titulars i 400 al text. És la del model (SemiBold i Light). El web de
   Nertel també la fa servir, però aquí la tria el client.
4. **Motius gràfics, tots del model**: cercles pàl·lids de fons, taques de degradat, la foto en cercle
   amb vora blanca i anell taronja discontinu, la placa magenta del titular de bloc, el número en un
   cercle de vora blanca, els discos blancs amb un anell que s'omple i la «G» grisa de fons.
5. **Una sola idea nostra: l'esfera dels 20 minuts.** A «Cómo empezamos», el disc amb anell del model es
   torna l'esfera d'un rellotge que marca els vint minuts de la reunió mentre es fa scroll i s'encenen
   els tres passos. Ve de l'acció principal del briefing («Reserva 20 minutos») i de la resposta en vint
   minuts.

Es manté el que l'usuari va descartar el 23-10-2026: ni logotips que giren ni xips de xifres flotants.

## Moviment

Tot és CSS lligat al scroll (`animation-timeline`), sense JavaScript, dins de
`@supports (animation-timeline: view())` i `prefers-reduced-motion: no-preference`. Fora d'aquests dos
blocs hi ha la composició final i completa.

- **Hero**: l'anell, el disc i la foto es desplacen a ritmes diferents en marxar de la primera pantalla.
- **Esfera dels 20 minuts**: secció fixa de 280svh (només si la finestra fa 620 px d'alt o més). El
  número és un `@property` enter pintat amb `counter()`.
- **Anatomia** (pàgines de servei): un dibuix en tres peces que el scroll munta mentre s'encén el punt
  de cada peça. Secció fixa de 300svh a partir de 1024 × 680; més petit, es munta en entrar.
- La resta entra amb `.reveal`.

## Imatges

- `public/images/portada-revision.webp` i `especialistas.webp` són **les dues fotos del model**, que són
  de banc d'imatges. No en sabem l'origen ni la llicència: s'ha de preguntar a Gestgroup abans de
  publicar, i el millor seria substituir-les per fotos seves.
- Les tres fotos de les pàgines de servei continuen sent les de la seva web vella.

## El logotip

`Logo` (`src/components/layout/Logo.tsx`) és el **fitxer original** (anell i «Gestgroup»), tret de la
plantilla de presentacions: un PNG de 1000 × 266 passat a WebP. En tema fosc s'aclareix amb un filtre
perquè «group» es llegeixi. `gestgroup-g-gris.webp` és la «G» grisa del model.

`src/app/icon.svg` encara és l'anell que vam redibuixar a partir del PNG de 59 px de la web vella:
**provisional** fins que ens passin el vectorial.
