// Traducció nostra dels textos del briefing v2.1 (que només els porta en castellà). Gestgroup l'ha de
// validar: vegeu «Pendent de confirmar» a docs/briefing-v2.1.md. Mateixes regles: ni «estalvi», ni
// «gratuït», ni anglicismes, ni serveis d'IT general.

import type { ServiceId, ServicePage } from "../types";
import type { Dictionary } from "./es";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · Eficiència econòmica en les comunicacions | Gestgroup",
      description: "Negociació amb operadors, gestió de factures i revisió de tarifes perquè la teva empresa pagui el just per la seva connectivitat.",
    },
    name: "Gestcost",
    tagline: "Eficiència econòmica en les comunicacions",
    cardText: "Paga el just als teus operadors i mantén-ho en el temps.",
    cardLink: "Veure Gestcost",
    image: "/images/servicio-gestor.webp",
    imageAlt: "Dues persones revisen dades en un portàtil durant una reunió",
    hero: {
      title: "Paga el just per la teva connectivitat",
      subtitle: "Negociem, revisem i controlem el que pagues als teus operadors.",
    },
    sections: [
      {
        kind: "cards",
        title: "Serveis",
        items: [
          { title: "Negociació amb operadors", text: "Aconseguim les millors condicions quan et venç el contracte." },
          { title: "Gestió de factures", text: "Revisem les teves factures cada dia i cada mes. Cap error es queda sense reclamar." },
          { title: "Eficiència econòmica", text: "En 2 o 3 mesos revisem les teves factures i detectem on millorar les teves tarifes." },
        ],
        note: ["Cada servei es pot contractar per separat o en conjunt."],
      },
      {
        kind: "list",
        title: "Què n'obtens",
        items: ["Una factura que entens i controles.", "Contractes ajustats al teu ús real.", "Un únic interlocutor davant de l'operador."],
      },
      { kind: "statement", title: "Honoraris vinculats a resultats", text: "Si la teva empresa no hi guanya, nosaltres tampoc." },
    ],
    closing: "Quant estàs pagant de més?",
  },
  gesthelp: {
    meta: {
      title: "GestHelp · Suport de comunicacions 24/7 | Gestgroup",
      description: "Suport de línies, dispositius i operadors 24/7, amb resposta en un màxim de 20 minuts.",
    },
    name: "GestHelp",
    tagline: "Suport de comunicacions 24/7",
    cardText: "Resposta en 20 minuts, qualsevol dia, a qualsevol hora.",
    cardLink: "Veure GestHelp",
    image: "/images/servicio-soporte.webp",
    imageAlt: "Tècnica de suport amb auriculars atenent una trucada",
    hero: {
      title: "Les teves comunicacions, sempre funcionant",
      subtitle: "Suport 24/7 amb resposta en un màxim de 20 minuts.",
    },
    sections: [
      {
        kind: "cards",
        title: "Serveis",
        items: [
          {
            title: "Suport 24/7",
            text: "Resolem les incidències de les teves línies, dispositius i connectivitat, els 365 dies de l'any. Resposta garantida en 20 minuts.",
          },
          { title: "Gestió amb l'operador", text: "Altes, baixes, canvis, terminals i reclamacions: parlem amb l'operador per tu." },
          { title: "Ordre en el teu suport", text: "Si la gestió d'incidències és un caos, l'ordenem." },
        ],
        note: [],
      },
      {
        kind: "list",
        title: "Per què GestHelp",
        items: [
          "Resposta en 20 minuts, per escrit.",
          "Sense contractar ni formar personal.",
          "Adaptat al teu nombre d'usuaris.",
          "I, com a conseqüència, una factura més eficient.",
        ],
      },
    ],
    closing: "Deixa el suport en bones mans",
  },
  gestmentoring: {
    meta: {
      title: "GestMentoring · Formem el teu pròxim responsable d'IT | Gestgroup",
      description: "Acompanyem el teu tècnic d'IT fins que pugui assumir la responsabilitat d'IT de la teva empresa.",
    },
    name: "GestMentoring",
    tagline: "El teu tècnic, el teu pròxim responsable d'IT",
    cardText: "Preparem el teu equip intern perquè assumeixi el control.",
    cardLink: "Veure GestMentoring",
    image: "/images/servicio-innova.webp",
    imageAlt: "Equip de treball reunit al voltant d'una taula amb portàtils",
    hero: {
      title: "El teu pròxim responsable d'IT ja treballa amb tu",
      subtitle: "Acompanyem el teu tècnic fins que pugui assumir el rol.",
    },
    sections: [
      {
        kind: "list",
        title: "Per a qui és",
        items: ["Empreses amb un tècnic d'IT amb potencial.", "Empreses que prefereixen formar talent intern abans que contractar fora."],
      },
      {
        kind: "list",
        title: "Què aporta",
        items: [
          "El teu tècnic aprèn a gestionar proveïdors, pressupostos i prioritats.",
          "Parla l'idioma de la direcció.",
          "La teva empresa guanya un responsable que ja coneix el negoci.",
        ],
      },
      { kind: "statement", title: "Com funciona", text: "Programa individual, sessions setmanals, principalment en línia." },
    ],
    closing: "Inverteix en qui ja coneix el teu negoci",
  },
};

const ca: Dictionary = {
  meta: {
    title: "Gestgroup · Especialistes en comunicacions d'empresa",
    description: "Negociem amb els teus operadors, controlem les teves factures i donem suport 24/7 amb resposta en 20 minuts. Reserva 20 minuts amb nosaltres.",
  },
  skip: "Salta al contingut",
  nav: {
    label: "Navegació principal",
    about: "Qui som",
    contact: "Contacte",
    cta: "Reserva 20 minuts",
    language: "Idioma",
    menu: "Menú",
    close: "Tanca el menú",
    themeLight: "Canvia al tema clar",
    themeDark: "Canvia al tema fosc",
  },
  hero: {
    titleStart: "Gestors de",
    titleHighlight: "tranquil·litat",
    titleEnd: "per a les teves comunicacions",
    lead: "Negociem amb els teus operadors, controlem les teves factures i resolem les teves incidències. Tu et dediques al teu negoci.",
    cta: "Reserva 20 minuts",
    secondary: "Coneix els nostres serveis",
    pileLabel: "Factures de comunicacions d'una empresa: Gestgroup les revisa, hi marca els errors i les deixa sota control.",
    invoice: "FACTURA",
    total: "TOTAL",
    stamp: "Sota control",
    sheets: [
      { label: "Línies", finding: "Sense ús" },
      { label: "Connectivitat", finding: "Tarifa antiga" },
      { label: "Terminals", finding: "Duplicat" },
      { label: "Centraleta", finding: "Error" },
      { label: "Dades", finding: "Fora de contracte" },
      { label: "Operador", finding: "Sense reclamar" },
    ],
  },
  services: {
    title: "Tres maneres d'ajudar-te",
    note: "Contracta cada servei per separat o la línia completa.",
  },
  why: {
    title: "Especialistes, no generalistes",
    items: [
      { title: "Només comunicacions.", text: "Preferim ser els millors en una cosa." },
      { title: "Al teu costat.", text: "Defensem els teus interessos davant dels operadors." },
      { title: "Sempre disponibles.", text: "24/7, els 365 dies de l'any, resposta en 20 minuts." },
      { title: "A la teva mida.", text: "Contractes només el que necessites." },
    ],
  },
  figures: {
    title: "Xifres clau",
    items: [
      { value: 25, prefix: "+", suffix: "", label: "anys en comunicacions d'empresa" },
      { value: 100, prefix: "+", suffix: "", label: "clients" },
      { value: 33, prefix: "", suffix: " %", label: "reducció mitjana de la despesa en comunicacions" },
      { value: 20, prefix: "", suffix: " min", label: "temps màxim de resposta, 24/7" },
    ],
  },
  start: {
    title: "20 minuts per saber què et podem aportar",
    steps: [
      "Reserves una reunió de 20 minuts a la nostra agenda.",
      "Respons 2 o 3 preguntes: quants serveis o usuaris tens i quant pagues, aproximadament.",
      "Surts amb un preu orientatiu de la mateixa reunió.",
    ],
  },
  clients: {
    title: "Empreses que ja confien en nosaltres",
  },
  closing: {
    title: "Parlem 20 minuts?",
    text: "Et diem, amb dades, què podem millorar en les teves comunicacions.",
  },
  servicePages,
  about: {
    meta: {
      title: "Qui som | Gestgroup",
      description: "Especialistes en comunicacions d'empresa des del 2010. Més de 100 clients. Gestcost, GestHelp i GestMentoring.",
    },
    title: "Especialistes en comunicacions d'empresa",
    paragraphs: [
      "Des del 2010 ajudem les empreses a pagar el just per les seves comunicacions i a fer que sempre funcionin.",
      "Vam néixer com a Gestcost i vam créixer amb els nostres clients, de la petita empresa a la multinacional. Avui som Gestgroup: gestors de tranquil·litat per a les teves comunicacions.",
    ],
    how: {
      title: "Com treballem",
      items: [
        { title: "Transparència.", text: "Dades clares i sense lletra petita." },
        { title: "Un interlocutor.", text: "Algú que coneix la teva empresa." },
        { title: "Compromís amb el resultat.", text: "Si la teva empresa hi guanya, nosaltres també." },
      ],
    },
    history: {
      title: "Trajectòria",
      items: [
        { when: "2010", text: "Neix Gestcost." },
        { when: "2012", text: "Comencem a gestionar el suport de comunicacions." },
        { when: "2015", text: "Grans clients i projectes internacionals." },
        { when: "2022", text: "Neix Gestgroup." },
        { when: "2026", text: "Ens centrem només en comunicacions." },
      ],
    },
    figures: {
      title: "Xifres",
      items: ["+25 anys", "+100 clients", "Espanya, Andorra i Portugal"],
    },
  },
  contact: {
    meta: {
      title: "Contacte · Reserva 20 minuts | Gestgroup",
      description: "Reserva una reunió de 20 minuts o escriu-nos. Gestgroup, Girona. 931 156 344.",
    },
    title: "Parlem 20 minuts",
    lead: "Reserva una reunió a la nostra agenda o escriu-nos.",
    booking: {
      title: "Reserva 20 minuts amb nosaltres",
      text: "Tria el dia i l'hora. En 20 minuts sabràs què et podem aportar i amb quin preu orientatiu. Rebràs la confirmació per correu amb l'enllaç a la videotrucada.",
      mobile: "Veure disponibilitat",
      frameTitle: "Calendari de reserves de Gestgroup",
      pending: "Aquí hi anirà el calendari de Microsoft Bookings de Gestgroup. Mentrestant, truca'ns o escriu-nos.",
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
    tagline: "Especialistes en comunicacions d'empresa",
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
};

export default ca;
