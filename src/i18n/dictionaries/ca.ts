// Traducció nostra dels textos de la presentació que Gestgroup va passar el 14-12-2026 (que només els
// porta en castellà; vegeu es.ts i docs/presentacio-2026-12.md). Gestgroup l'ha de validar.

import type { ServiceId, ServicePage } from "../types";
import type { Dictionary } from "./es";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · Optimització de costos informàtics | Gestgroup",
      description: "Analitzem les teves factures i optimitzem els costos de l'àrea d'informàtica amb mètodes Lean i Kaizen. 33 % d'estalvi mitjà.",
    },
    name: "Gestcost",
    word: "Cost",
    tagline: "Optimització de costos informàtics",
    intro:
      "Gestcost, amb més de 20 anys d'experiència en consultoria de telecomunicacions, evoluciona a Gestgroup per oferir la possibilitat d'analitzar, gestionar i optimitzar costos de l'àrea d'informàtica. Actualment Gestcost ha evolucionat i té una gran capacitat d'analitzar i optimitzar la resta de costos del vessant d'informàtica.",
    cardLink: "Veure Gestcost",
    image: "/images/gestcost.webp",
    imageAlt: "Una persona consulta el mòbil sobre una taula amb informes",
    points: [
      {
        mark: "1",
        title: "Anàlisi",
        subtitle: "De les factures",
        text: "Analitzem les factures del nostre client i l'assessorem cap a la presa de decisions òptima sense perdre servei.",
      },
      {
        mark: "2",
        title: "Optimització",
        subtitle: "Dels costos",
        text: "Optimització de costos de qualsevol tipus de factures amb mètodes Lean (optimització) i Kaizen (millora contínua).",
      },
      {
        mark: "%",
        title: "33 %",
        subtitle: "D'estalvi mitjà",
        text: "Millorem el seu rendiment econòmic en temps i diners. 33 % d'estalvi de mitjana de tot el departament.",
      },
    ],
    // Del PowerPoint original (diapositives 14, 15, 24 i 57). «Què analitzem» és un títol nostre: la
    // diapositiva es diu «Price list» (resta de la plantilla) i no hi posem els mesos, que no s'entenen.
    blocks: [
      {
        kind: "steps",
        title: "Què podem fer per vosaltres?",
        figure: { value: 33, suffix: " %", label: "Estalvi mitjà" },
        items: [
          { title: "Anàlisi", text: "Identifiquem àrees de millora i oferim recomanacions estratègiques." },
          { title: "Estalvi", text: "Reduïm costos i millorem la rendibilitat amb solucions adaptades." },
          { title: "Gestió", text: "Simplifiquem operacions per assolir objectius de manera efectiva." },
          { title: "Negociació de contractes", text: "Maximitzem el valor dels teus contractes amb experts en negociació." },
          { title: "Suport a l'usuari", text: "Resolem els teus problemes tecnològics de manera ràpida i eficient." },
        ],
      },
      {
        kind: "audit",
        title: "En què consisteix l'anàlisi gratuïta?",
        heading: "Anàlisi gratuïta d'estudi d'optimització de costos",
        paragraphs: [
          "Des de Gestgroup ens volem comprometre a fer una auditoria de costos totalment gratuïta.",
          "Analitzem i optimitzem els costos del departament d'informàtica per reduir costos i guanyar en inversió.",
        ],
        facts: ["El temps de dedicació aproximat serà de 6 hores per part del client.", "El termini de lliurament de l'informe és d'1 mes."],
        phases: ["Recopilació de dades", "Anàlisi de la informació", "Creació de l'informe", "Interpretació de resultats", "Consideracions ètiques"],
      },
      {
        kind: "cards",
        title: "Què analitzem",
        items: [
          { title: "Comunicacions", text: "Mòbil, fix i dades." },
          { title: "Material informàtic", text: "Compra d'equips informàtics, d'elements de xarxa i d'altres elements informàtics." },
          { title: "Programes informàtics", text: "Despesa en desenvolupament de programes i en anàlisi de millores en programes informàtics." },
        ],
      },
      {
        kind: "cards",
        title: "Davant de l'operador",
        items: [
          { title: "Agnòstics", text: "Som agnòstics i negociem sempre a favor dels interessos del nostre client i no de l'operador." },
          { title: "Sense comissions", text: "El nostre valor és en l'estalvi i la gestió sempre a favor dels interessos del nostre client; no tenim comissions de cap operador." },
        ],
      },
    ],
  },
  gesthelp: {
    meta: {
      title: "GestHelp · Molt més que un HelpDesk | Gestgroup",
      description: "Tècnics de nivell 1 ràpids i eficaços, sense permanències i disponibles les 24 hores per a les incidències i peticions de la teva empresa.",
    },
    name: "GestHelp",
    word: "Help",
    tagline: "Molt més que un HelpDesk",
    intro:
      "Des de Gestgroup volem que tingui totes les eines possibles cobertes i que, davant de qualsevol incident que hi hagi a la seva companyia, el puguem assessorar i solucionar-l'hi al més ràpid possible. Dubtes, incidències, manteniment, per mantenir la salut de la seva empresa en el millor estat possible.",
    cardLink: "Veure GestHelp",
    image: "/images/gesthelp.webp",
    imageAlt: "Dos tècnics de suport amb auriculars atenen trucades",
    points: [
      {
        mark: "S",
        title: "Tècnics",
        subtitle: "Avançats",
        text: "Tècnics de nivell 1 ràpids i eficaços. Preparats per ajudar els usuaris en el que necessitin.",
      },
      {
        mark: "O",
        title: "Econòmics",
        subtitle: "I sense permanències",
        text: "Tot això ho volem oferir al preu més competitiu possible pel bé del nostre client.",
      },
      {
        mark: "S",
        title: "Disponibles",
        subtitle: "24 h del dia",
        text: "El nostre HelpDesk és a la seva disposició sempre que el necessiti per a incidències i peticions.",
      },
    ],
    blocks: [{ kind: "support" }],
  },
  gestmanager: {
    meta: {
      title: "GestManager · Management del seu departament d'IT | Gestgroup",
      description: "Gestionem el departament d'IT, n'optimitzem la infraestructura i guiem la transformació digital de la teva empresa.",
    },
    name: "GestManager",
    word: "Manager",
    tagline: "Management del seu departament d'IT",
    intro:
      "Durant tots aquests anys hem adquirit coneixement gestionant departaments de manera interna i externa i li volem oferir tota la nostra experiència per ajudar la seva empresa.",
    cardLink: "Veure GestManager",
    image: "/images/gestmanager.webp",
    imageAlt: "Un directiu parla per telèfon davant del portàtil",
    points: [
      {
        mark: "C",
        title: "Gestió",
        subtitle: "Del departament d'IT",
        text: "Analitzem i assessorem el nostre client cap a la presa de decisions òptima, sempre pensant en el negoci.",
      },
      {
        mark: "I",
        title: "Optimització",
        subtitle: "De la infraestructura",
        text: "Optimitzem tots els processos interns amb estratègies de Lean aplicades a IT i creem noves estratègies.",
      },
      {
        mark: "O",
        title: "Transformació",
        subtitle: "Del negoci",
        text: "El guiem cap a la transformació digital de la seva empresa, molt més moderna, rendible i competitiva.",
      },
    ],
    // Del PowerPoint original (diapositiva 8). El títol és nostre.
    blocks: [
      {
        kind: "cards",
        title: "Com ho fem",
        items: [
          { title: "Management", text: "Del seu departament d'IT. Serveis, costos i personal." },
          { title: "Lean", text: "De la seva infraestructura informàtica. Optimització de costos i processos." },
          { title: "Kaizen", text: "Manteniment dels costos i millora contínua." },
        ],
      },
    ],
  },
  gestworld: {
    meta: {
      title: "GestWorld · Internacionals i amb la mateixa fiabilitat | Gestgroup",
      description: "Gestió de factures a cada país i suport internacional en diferents idiomes, 24 hores, els 365 dies de l'any.",
    },
    name: "GestWorld",
    word: "World",
    tagline: "Internacionals i amb la mateixa fiabilitat de sempre",
    intro:
      "Donar la mateixa qualitat d'Espanya fora de les nostres fronteres, es pot. Això és el que volem oferir i demostrar als nostres clients, mostrant-los que els seus usuaris a escala mundial seran atesos de la mateixa manera i amb la mateixa fiabilitat que en territori nacional. Un dels grans reptes de les companyies.",
    cardLink: "Veure GestWorld",
    image: "/images/gestworld.webp",
    imageAlt: "Mapa del món dibuixat amb punts de llum",
    points: [
      {
        mark: "1",
        title: "Gestió",
        subtitle: "Mundial",
        text: "Analitzarem i gestionarem les seves factures de cada país, sigui quin sigui l'operador que hi hagi a cada regió.",
      },
      {
        mark: "2",
        title: "Únics",
        subtitle: "I sense permanències",
        text: "No ens importa el lloc, ens importen les persones i atendre'l d'una manera única. Som part de la companyia.",
      },
      {
        mark: "3",
        title: "Suport",
        subtitle: "Internacional",
        text: "Diferents idiomes, resposta en 30 min i 24 hores disponibles els 365 dies de l'any. Atenció personalitzada.",
      },
    ],
    // L'última diapositiva de la presentació. Les cinc paraules no es tradueixen: són el seu «gràcies» en cinc idiomes.
    blocks: [{ kind: "band", title: "Creuant fronteres junts", text: "Sempre amb tu", words: ["Gracias", "Thank you", "Obrigado", "Danke", "شكراً"] }],
  },
};

const ca: Dictionary = {
  meta: {
    title: "Gestgroup · La teva consultoria que pensa en l'estalvi",
    description: "Optimitzem els costos i els recursos del departament d'informàtica: negociació, estalvi, reporting, projectes i suport les 24 hores, els 365 dies de l'any.",
  },
  skip: "Salta al contingut",
  nav: {
    label: "Navegació principal",
    about: "Qui som",
    contact: "Contacte",
    cta: "Parla amb un assessor",
    language: "Idioma",
    menu: "Menú",
    close: "Tanca el menú",
    themeLight: "Canvia al tema clar",
    themeDark: "Canvia al tema fosc",
  },
  hero: {
    // L'etiqueta és la que porten les seves diapositives a la vora; la frase, el principi de «Companyia».
    eyebrow: "Especialistes en optimització",
    title: "La teva consultoria que pensa en l'estalvi",
    lead: "Empresa especialitzada en optimització de costos i recursos dels departaments de tecnologia de la informació.",
    keywords: ["Negociació", "Estalvi", "Reporting", "Suport"],
    secondary: "Coneix els nostres serveis",
    photoAlt: "Perfil d'un home fos amb el perfil d'una ciutat",
  },
  help: {
    title: "Serveis",
    headingStart: "Què podem fer nosaltres per",
    headingHighlight: "ajudar",
    headingEnd: "la teva empresa?",
    text: "Gestgroup, empresa especialitzada en estalvi de costos, actualment està dissenyada per oferir serveis d'optimització disminuint la despesa, optimitzant els serveis i millorant els processos interns. Aconseguint així que els departaments d'informàtica siguin molt més rendibles i productius.",
    items: [
      { title: "Negociació,", text: "de tots els costos del departament d'informàtica." },
      { title: "Estalvi,", text: "de les seves factures del departament d'informàtica." },
      { title: "Reporting,", text: "manteniment dels costos i millora contínua." },
      { title: "Projectes,", text: "per decidir i executar la millor decisió per al negoci." },
      { title: "Suport,", text: "amb tècnics especialitzats, 24 hores i els 365 dies de l'any." },
    ],
  },
  lines: {
    title: "Les nostres línies",
  },
  figures: {
    title: "Gestgroup en números",
    items: [
      { value: 26, prefix: "", suffix: "", label: "Empleats" },
      { value: 33, prefix: "", suffix: " %", label: "Estalvi mitjà" },
      { value: 25, prefix: "", suffix: "", label: "Anys d'experiència" },
      { value: 100, prefix: "+", suffix: "", label: "Clients fixos" },
    ],
    heading: "Presents per ajudar-lo",
    text: "Tenim la filosofia d'estar constantment pendents de les necessitats del nostre client, oferint transparència i tracte exclusiu a tots ells. Un ADN que volem transmetre als nostres empleats i als qui ens envolten. Gestgroup disposa d'un equip d'especialistes amb 25 anys d'experiència a l'esquena.",
  },
  support: {
    title: "Servei de suport",
    chart: [
      { value: "15.800", label: "usuaris" },
      { value: "6", label: "Operadors" },
      { value: "3", label: "SO" },
      { value: "30", label: "min" },
    ],
    chartLabel: "Gràfic del servei de suport: 15.800 usuaris, 6 operadors, 3 sistemes operatius i 30 minuts de resolució",
    items: [
      { title: "Usuaris", text: "Donem servei a més de 15.000 usuaris a tot el món." },
      { title: "Multipartners", text: "Habituats a treballar amb diferents partners: Telefónica, Microsoft, Samsung, Holafly, SAP…" },
      { title: "Sistemes operatius", text: "Donem suport a diferents SO com Android, iOS i Windows." },
      { title: "Temps de resolució", text: "Temps mitjà de resolució als clients: 30 minuts." },
    ],
  },
  // Gràfics amb DADES D'EXEMPLE (l'usuari els va demanar el 14-12-2026 per veure com quedarien). Cap xifra
  // d'aquí és de Gestgroup: s'han de canviar per les reals o treure la secció abans de publicar.
  charts: {
    title: "Resultats en xifres",
    demo: "Dades d'exemple",
    note: "Aquestes xifres són de mostra, per veure com quedarien els gràfics. Se substituiran per les dades reals de Gestgroup.",
    donut: {
      title: "Repartiment dels costos analitzats",
      items: [
        { label: "Comunicacions", value: 45 },
        { label: "Material informàtic", value: 30 },
        { label: "Programes informàtics", value: 25 },
      ],
    },
    bars: {
      title: "Estalvi mitjà per any",
      items: [
        { label: "2021", value: 21 },
        { label: "2022", value: 24 },
        { label: "2023", value: 27 },
        { label: "2024", value: 29 },
        { label: "2025", value: 31 },
        { label: "2026", value: 33 },
      ],
    },
    line: {
      title: "Clients actius",
      items: [
        { label: "2021", value: 48 },
        { label: "2022", value: 61 },
        { label: "2023", value: 72 },
        { label: "2024", value: 84 },
        { label: "2025", value: 95 },
        { label: "2026", value: 104 },
      ],
    },
  },
  clients: {
    title: "Alguns dels nostres clients",
  },
  value: {
    title: "Valor afegit",
    heading: "Tota la nostra experiència, a les seves mans",
    text: "Els beneficis que obté amb Gestgroup superen amb escreix la inversió.",
    items: ["Management", "Optimització", "Mentoring", "Help"],
    cta: "Contacta amb els nostres assessors per a més informació.",
    photoAlt: "Encaixada de mans sobre un fons de gràfics i edificis",
  },
  servicePages,
  about: {
    meta: {
      title: "Qui som | Gestgroup",
      description: "Empresa especialitzada en optimització de costos i recursos dels departaments de tecnologia de la informació. Més de 25 anys d'experiència.",
    },
    title: "Qui som",
    label: "Companyia",
    side: "Optimització",
    photoAlt: "Vista aèria d'un edifici amb una rampa en espiral",
    paragraphs: [
      "Gestgroup, empresa especialitzada en optimització de costos i recursos dels departaments de tecnologia de la informació, neix de l'actual divisió Gestcost, especialistes en optimització i gestió en comunicacions.",
      "En els nostres clients vam detectar la importància d'optimitzar costos en diverses àrees dels departaments d'informàtica. És per això que vam decidir ampliar els nostres serveis amb la finalitat de millorar la despesa del departament d'IT i l'automatització de processos interns que ajudin a millorar l'eficiència de la companyia.",
      "Gestgroup presta serveis d'auditoria, consultoria, assessorament, suport a l'usuari i desenvolupament en el sector IT, principalment per a empreses i multinacionals, nacionals i internacionals.",
      "Amb més de 25 anys d'experiència en el sector, la nostra companyia té com a missió millorar l'eficiència en la productivitat i reduir costos, augmentant de manera continuada el valor dels departaments de sistemes.",
    ],
    // Del PowerPoint original (diapositives 2 i 6).
    growing: {
      title: "Creixent junts",
      text: "Des de Gestgroup ajudem les empreses a assolir el seu màxim potencial en gestió i optimització gràcies al nostre coneixement i a la nostra experiència de tots aquests anys al servei dels nostres clients.",
    },
    vision: {
      title: "Visió",
      text: "Ens esforcem per ser líders globals en l'optimització de costos i recursos de TI, oferint solucions innovadores que impulsin la competitivitat dels nostres clients. Volem ser el soci preferit d'empreses i multinacionals que desitgen maximitzar el valor de les seves inversions en tecnologia i millorar el seu rendiment a llarg termini.",
    },
    mission: {
      title: "Missió",
      text: "A Gestgroup ens dediquem a millorar l'eficiència i reduir costos als departaments de tecnologia de la informació. El nostre objectiu és augmentar el valor dels sistemes informàtics dels nostres clients mitjançant serveis especialitzats d'auditoria, consultoria i desenvolupament, adaptats a les necessitats específiques de cada empresa.",
    },
    history: {
      title: "Història de la companyia",
      items: [
        {
          when: "2000",
          label: "Neix Gestcost",
          text: "Fundada el 2000, Gestcost va néixer per assessorar i optimitzar els costos telefònics de les empreses, aconseguint així els nostres primers èxits en gestió i estalvi telefònic.",
        },
        {
          when: "2012",
          label: "Creixement",
          text: "Vam anar creixent i millorant en la nostra gestió i en la qualitat del servei. Gestió, estalvi i suport a l'usuari.",
        },
        {
          when: "2013",
          label: "Gestió de mitjanes empreses",
          text: "A poc a poc van anar creixent la nostra cartera i els nostres serveis amb l'ajuda dels nostres coneixements i la confiança dels nostres clients.",
        },
        {
          when: "2015",
          label: "Gestió de grans empreses",
          text: "Amb el temps comencen a arribar nous reptes, noves empreses i nous projectes, augmentant així el nostre valor i el nostre equip.",
        },
        {
          when: "2020",
          label: "Covid",
          text: "Expansió del nostre departament d'atenció a l'usuari a escala mundial, atenent més de 15.000 usuaris.",
        },
        {
          when: "2026",
          label: "Evolució",
          text: "Ampliació dels serveis de gestió de tot el departament d'IT, outsourcing i mentoria. Oferint així serveis de valor als nostres clients.",
        },
      ],
    },
    advisors: {
      label: "Necessita més informació?",
      title: "Assessors especialitzats",
      text: "Disposem d'assessors especialitzats que l'assessoraran en tot el que necessiti a qualsevol punt del món.",
      note: "Sempre atents per ajudar-te",
    },
  },
  contact: {
    meta: {
      title: "Contacte | Gestgroup",
      description: "Parla amb els nostres assessors especialitzats: reserva una reunió o escriu-nos. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      title: "Reserva una reunió amb els nostres assessors",
      text: "Tria el dia i l'hora. Rebràs la confirmació per correu amb l'enllaç a la videotrucada.",
      mobile: "Veure disponibilitat",
      frameTitle: "Calendari de reserves de Gestgroup",
      pending: "Aquí hi anirà el calendari de Microsoft Bookings de Gestgroup. Mentrestant, truca'ns o escriu-nos.",
      // Traducció de la simulació de la reserva (vegeu es.ts).
      flow: {
        demo: "Demostració",
        demoNote: "Així serà la reserva quan connectem el calendari de Gestgroup. De moment no reserva res: per quedar ara, truca'ns o escriu-nos.",
        steps: [
          "Tema",
          "Dia i hora",
          "Les teves dades",
          "Confirmació",
        ],
        topicTitle: "De què vols parlar?",
        topicText: "En pots triar més d'un. Així arribem a la reunió amb el teu cas preparat.",
        fromDiagnosis: "Segons el teu diagnòstic",
        dayTitle: "Tria dia i hora",
        dayText: "Hora de Madrid.",
        pickDay: "Tria un dia per veure les hores lliures.",
        prevWeek: "Setmana anterior",
        nextWeek: "Setmana següent",
        detailsTitle: "A qui esperem?",
        detailsText: "Només el que cal per enviar-te la invitació.",
        back: "Anterior",
        next: "Continuar",
        submit: "Reservar",
        doneTitle: "Així quedarà la teva reserva",
        nextTitle: "Què passa després",
        nextSteps: [
          "T'arriba la invitació per correu, amb l'enllaç a la videotrucada.",
          "S'afegeix al teu calendari; des del mateix correu la pots canviar o anul·lar.",
          "Qui t'atén arriba amb el teu tema i les teves respostes ja llegits.",
        ],
        again: "Tornar-ho a provar",
        errors: {
          topic: "Tria un tema.",
          slot: "Tria un dia i una hora.",
          details: "Revisa el teu nom, l'empresa i el correu.",
        },
      },
    },
    formTitle: "Escriu-nos",
    phoneTitle: "Telèfon",
    emailTitle: "Correu",
    addressTitle: "Adreça",
    form: {
      name: "Nom",
      company: "Empresa",
      role: "Càrrec",
      email: "Correu electrònic",
      phone: "Telèfon",
      lines: "Nre. aproximat de línies o usuaris",
      service: "Servei d'interès",
      serviceChoose: "Tria una opció",
      serviceHint: "en pots marcar més d'un",
      serviceUnknown: "Encara no ho sé",
      message: "Missatge",
      optional: "opcional",
      privacy: "Accepto la",
      privacyLink: "política de privacitat",
      submit: "Enviar",
      sending: "S'està enviant…",
      success: "Gràcies. Hem rebut la teva sol·licitud i et contactarem en menys de 24 hores laborables.",
      again: "Enviar una altra sol·licitud",
      errors: {
        name: "Escriu el teu nom.",
        company: "Escriu el nom de l'empresa.",
        email: "Revisa el correu: hi falta l'@ o el domini.",
        phone: "Escriu un telèfon: només números, espais i el signe +.",
        lines: "Escriu un número, sense lletres.",
        service: "Tria un servei.",
        privacy: "Necessitem que acceptis la política de privacitat.",
        server: "No s'ha pogut enviar. Torna-ho a provar o truca'ns al 931 156 344.",
      },
    },
  },
  footer: {
    tagline: "La teva consultoria que pensa en l'estalvi",
    services: "Serveis",
    company: "Empresa",
    contact: "Contacte",
    legal: "Legal",
    rights: "Tots els drets reservats.",
    top: "Torna a dalt",
    madeBy: "Web feta per",
  },
  legal: {
    notice: "Avís legal",
    privacy: "Política de privacitat",
    cookies: "Política de galetes",
    note: "Informació legal de GESTGROUP IT SERVICES S.L.",
    updated: "El text és en castellà, com el de la «Nota legal y política de cookies» de gestgroup.es.",
  },
  notFound: {
    title: "Aquesta pàgina no existeix",
    text: "Potser l'enllaç és antic. El que buscaves segurament és a la pàgina principal.",
    back: "Ves a l'inici",
  },
  // El que segueix NO és de la presentació (vegeu es.ts): els noms i els retrats són els de la seva
  // diapositiva de contacte; els càrrecs s'han de confirmar. Les preguntes del diagnòstic les hem escrit
  // nosaltres: Gestgroup les ha de validar.
  people: {
    items: [
      { name: "Albert Giró", role: "Fundador", alt: "Retrat d'Albert Giró" },
      { name: "Cristian Borrego", role: "Atenció al client", alt: "Retrat de Cristian Borrego" },
    ],
  },
  interview: {
    title: "Gestgroup, explicat pel seu fundador",
    text: "L'Albert Giró explica al pòdcast Gana & Sé Feliz com va néixer Gestcost i per què el servei va abans que el preu.",
    play: "Veure l'entrevista",
    note: "El vídeo es carrega des de YouTube en prémer.",
    frameTitle: "Entrevista a Albert Giró al pòdcast Gana & Sé Feliz",
  },
  diag: {
    meta: {
      title: "Diagnòstic en cinc preguntes | Gestgroup",
      description: "Cinc preguntes per saber per on començar a optimitzar els costos i el suport de la teva empresa.",
    },
    teaser: {
      title: "Per on pot millorar la teva empresa?",
      text: "Cinc preguntes i sabràs per on començaríem.",
      cta: "Fes el diagnòstic",
    },
    title: "Diagnòstic en cinc preguntes",
    lead: "Cinc preguntes. En acabar et diem per on començaríem.",
    progress: "Pregunta {n} de {total}",
    back: "Anterior",
    questions: [
      {
        q: "Quantes línies o usuaris gestiona la teva empresa?",
        options: ["Menys de 10", "Entre 10 i 50", "Entre 50 i 200", "Més de 200"],
      },
      {
        q: "Qui revisa les factures dels teus operadors?",
        options: ["Ningú les revisa a fons", "Administració, quan pot", "Una persona dedicada", "Un proveïdor extern"],
      },
      {
        q: "Quan venç el contracte amb el teu operador?",
        options: ["En menys de sis mesos", "Entre sis mesos i un any", "D'aquí a més d'un any", "No ho sé"],
      },
      {
        q: "Quan hi ha una incidència, quant triguen a respondre't?",
        options: ["Minuts", "Hores", "Dies", "Depèn de amb qui parli"],
      },
      {
        q: "Qui porta la tecnologia a la teva empresa?",
        options: ["Ningú en concret", "Un tècnic intern", "Un responsable d'informàtica", "Un proveïdor extern"],
      },
    ],
    result: {
      title: "Per aquí començaríem",
      text: "Segons les teves respostes, això és el que més et pot ajudar. Ho mirem amb tu en una reunió.",
      fine: "Ho tens ben encaminat. Tot i així, ho contrastem amb tu amb dades en una reunió.",
      send: "Enviar les meves respostes",
      again: "Repetir el diagnòstic",
      summary: "Les meves respostes al diagnòstic:",
    },
  },
};

export default ca;
