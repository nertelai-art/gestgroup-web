// Traducció nostra a l'anglès (britànic) dels textos del briefing v2.1, que només els porta en castellà.
// Gestgroup l'ha de validar: vegeu «Pendent de confirmar» a docs/briefing-v2.1.md. Mateixes regles que
// al castellà i al català: res d'estalvi, de gratuïtat ni de serveis d'IT general.

import type { ServiceId, ServicePage } from "../types";
import type { Dictionary } from "./es";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · Cost efficiency in communications | Gestgroup",
      description: "Operator negotiation, invoice management and tariff reviews so your company pays the right price for its connectivity.",
    },
    name: "Gestcost",
    tagline: "Cost efficiency in communications",
    cardText: "Pay your operators the right price, and keep it that way.",
    cardLink: "See Gestcost",
    image: "/images/servicio-gestor.webp",
    imageAlt: "Two people review data on a laptop during a meeting",
    hero: {
      title: "Pay the right price for your connectivity",
      subtitle: "We negotiate, review and control what you pay your operators.",
    },
    sections: [
      {
        kind: "cards",
        title: "Services",
        items: [
          { title: "Operator negotiation", text: "We secure the best terms when your contract expires." },
          { title: "Invoice management", text: "We review your invoices every day and every month. No error goes unclaimed." },
          { title: "Cost efficiency", text: "In 2 or 3 months we review your invoices and find where your tariffs can improve." },
        ],
        note: ["Each service can be contracted separately or together."],
      },
      {
        kind: "list",
        title: "What you get",
        items: ["An invoice you understand and control.", "Contracts matched to your actual use.", "A single point of contact with the operator."],
      },
      { kind: "statement", title: "Fees tied to results", text: "If your company doesn't gain, neither do we." },
    ],
    closing: "How much are you overpaying?",
  },
  gesthelp: {
    meta: {
      title: "GestHelp · 24/7 communications support | Gestgroup",
      description: "24/7 support for lines, devices and operators, with a response within 20 minutes at most.",
    },
    name: "GestHelp",
    tagline: "24/7 communications support",
    cardText: "A response in 20 minutes, any day, any time.",
    cardLink: "See GestHelp",
    image: "/images/servicio-soporte.webp",
    imageAlt: "Support technician wearing a headset while taking a call",
    hero: {
      title: "Your communications, always working",
      subtitle: "24/7 support with a response within 20 minutes at most.",
    },
    sections: [
      {
        kind: "cards",
        title: "Services",
        items: [
          {
            title: "24/7 support",
            text: "We resolve incidents with your lines, devices and connectivity, 365 days a year. Guaranteed response in 20 minutes.",
          },
          { title: "Dealing with the operator", text: "New lines, cancellations, changes, handsets and claims: we talk to the operator for you." },
          { title: "Order in your support", text: "If incident handling is chaos, we put it in order." },
        ],
        note: [],
      },
      {
        kind: "list",
        title: "Why GestHelp",
        items: [
          "A response in 20 minutes, in writing.",
          "No staff to hire or train.",
          "Sized to your number of users.",
          "And, as a result, a more efficient invoice.",
        ],
      },
    ],
    closing: "Leave your support in good hands",
  },
  gestmentoring: {
    meta: {
      title: "GestMentoring · We train your next head of IT | Gestgroup",
      description: "We mentor your IT technician until they can take on responsibility for IT at your company.",
    },
    name: "GestMentoring",
    tagline: "Your technician, your next head of IT",
    cardText: "We prepare your in-house team to take control.",
    cardLink: "See GestMentoring",
    image: "/images/servicio-innova.webp",
    imageAlt: "A team gathered around a table with laptops",
    hero: {
      title: "Your next head of IT already works with you",
      subtitle: "We mentor your technician until they can take on the role.",
    },
    sections: [
      {
        kind: "list",
        title: "Who it is for",
        items: ["Companies with an IT technician who has potential.", "Companies that would rather develop in-house talent than hire externally."],
      },
      {
        kind: "list",
        title: "What it brings",
        items: [
          "Your technician learns to manage suppliers, budgets and priorities.",
          "They speak the language of management.",
          "Your company gains a lead who already knows the business.",
        ],
      },
      { kind: "statement", title: "How it works", text: "Individual programme, weekly sessions, mainly remote." },
    ],
    closing: "Invest in someone who already knows your business",
  },
};

const en: Dictionary = {
  meta: {
    title: "Gestgroup · Specialists in business communications",
    description: "We negotiate with your operators, control your invoices and provide 24/7 support with a response in 20 minutes. Book 20 minutes with us.",
  },
  skip: "Skip to content",
  nav: {
    label: "Main navigation",
    about: "About us",
    contact: "Contact",
    cta: "Book 20 minutes",
    language: "Language",
    menu: "Menu",
    close: "Close menu",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
  },
  hero: {
    titleStart: "Managing",
    titleHighlight: "peace of mind",
    titleEnd: "for your communications",
    lead: "We negotiate with your operators, control your invoices and resolve your incidents. You focus on your business.",
    cta: "Book 20 minutes",
    secondary: "Discover our services",
    photoAlt: "Two people go over printed charts at a table",
  },
  services: {
    title: "Three ways to help you",
    note: "Contract each service separately or the full line.",
  },
  why: {
    title: "Specialists, not generalists",
    photoAlt: "A professional looks out of a large office window",
    items: [
      { title: "Communications only.", text: "We prefer to be the best at one thing." },
      { title: "On your side.", text: "We defend your interests with the operators." },
      { title: "Always available.", text: "24/7, 365 days a year, a response in 20 minutes." },
      { title: "Made to measure.", text: "You contract only what you need." },
    ],
  },
  figures: {
    title: "Key figures",
    items: [
      { value: 25, prefix: "+", suffix: "", label: "years in business communications" },
      { value: 100, prefix: "+", suffix: "", label: "clients" },
      { value: 33, prefix: "", suffix: " %", label: "average reduction in communications spend" },
      { value: 20, prefix: "", suffix: " min", label: "maximum response time, 24/7" },
    ],
  },
  start: {
    title: "20 minutes to find out what we can do for you",
    dialLabel: "Clock face with the 20 minutes of the meeting marked",
    steps: [
      "Book a 20-minute meeting in our diary.",
      "You answer 2 or 3 questions: how many services or users you have and roughly how much you pay.",
      "You leave the same meeting with an indicative price.",
    ],
  },
  clients: {
    title: "Companies that already trust us",
  },
  closing: {
    title: "Shall we talk for 20 minutes?",
    text: "We tell you, with data, what we can improve in your communications.",
  },
  servicePages,
  about: {
    meta: {
      title: "About us | Gestgroup",
      description: "Specialists in business communications since 2010. More than 100 clients. Gestcost, GestHelp and GestMentoring.",
    },
    title: "Specialists in business communications",
    paragraphs: [
      "Since 2010 we have helped companies pay the right price for their communications and keep them working at all times.",
      "We started out as Gestcost and grew with our clients, from small businesses to multinationals. Today we are Gestgroup: managing peace of mind for your communications.",
    ],
    how: {
      title: "How we work",
      items: [
        { title: "Transparency.", text: "Clear data and no small print." },
        { title: "One point of contact.", text: "Someone who knows your company." },
        { title: "Committed to results.", text: "If your company gains, so do we." },
      ],
    },
    history: {
      title: "Our history",
      items: [
        { when: "2010", text: "Gestcost is founded." },
        { when: "2012", text: "We start managing communications support." },
        { when: "2015", text: "Major clients and international projects." },
        { when: "2022", text: "Gestgroup is founded." },
        { when: "2026", text: "We focus solely on communications." },
      ],
    },
    figures: {
      title: "Figures",
      items: ["+25 years", "+100 clients", "Spain, Andorra and Portugal"],
    },
  },
  contact: {
    meta: {
      title: "Contact · Book 20 minutes | Gestgroup",
      description: "Book a 20-minute meeting or write to us. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      title: "Book 20 minutes with us",
      text: "Choose the day and time. In 20 minutes you will know what we can do for you and at what indicative price. You will receive confirmation by email with the link to the video call.",
      mobile: "See availability",
      frameTitle: "Gestgroup booking calendar",
      pending: "Gestgroup's Microsoft Bookings calendar will go here. In the meantime, call us or write to us.",
      // Traducció de la simulació de la reserva (vegeu es.ts).
      flow: {
        demo: "Demo",
        demoNote: "This is how booking will work once Gestgroup's calendar is connected. For now it books nothing: to arrange a meeting today, call us or write to us.",
        steps: [
          "Topic",
          "Day and time",
          "Your details",
          "Confirmation",
        ],
        topicTitle: "What would you like to talk about?",
        topicText: "You can pick more than one. So we come to the meeting with your case prepared.",
        fromDiagnosis: "From your diagnosis",
        dayTitle: "Pick a day and a time",
        dayText: "Madrid time.",
        pickDay: "Pick a day to see the open times.",
        prevWeek: "Previous week",
        nextWeek: "Next week",
        detailsTitle: "Who are we expecting?",
        detailsText: "Only what we need to send you the invitation.",
        diagTitle: "Your diagnosis answers travel with the booking",
        back: "Back",
        next: "Continue",
        submit: "Book",
        doneTitle: "This is how your booking will look",
        nextTitle: "What happens next",
        nextSteps: [
          "You get the invitation by email, with the link to the video call.",
          "It's added to your calendar; from that same email you can change or cancel it.",
          "Whoever meets you arrives having read your topic and your answers.",
        ],
        again: "Try again",
        errors: {
          topic: "Pick a topic.",
          slot: "Pick a day and a time.",
          details: "Check your name, your company and the email.",
        },
      },
    },
    formTitle: "Write to us",
    phoneTitle: "Phone",
    emailTitle: "Email",
    addressTitle: "Address",
    form: {
      name: "Name",
      company: "Company",
      role: "Job title",
      email: "Email",
      phone: "Phone",
      lines: "Approx. number of lines or users",
      service: "Service of interest",
      serviceChoose: "Choose an option",
      serviceUnknown: "I don't know yet",
      message: "Message",
      optional: "optional",
      privacy: "I accept the",
      privacyLink: "privacy policy",
      submit: "Send",
      sending: "Sending…",
      success: "Thank you. We have received your request and will contact you within 24 working hours.",
      again: "Send another request",
      errors: {
        name: "Enter your name.",
        company: "Enter the company name.",
        email: "Check the email: the @ or the domain is missing.",
        phone: "Enter a phone number: digits, spaces and the + sign only.",
        lines: "Enter a number, without letters.",
        service: "Choose a service.",
        privacy: "We need you to accept the privacy policy.",
        server: "It could not be sent. Try again or call us on 931 156 344.",
      },
    },
  },
  footer: {
    tagline: "Specialists in business communications",
    services: "Services",
    company: "Company",
    contact: "Contact",
    legal: "Legal",
    rights: "All rights reserved.",
    top: "Back to top",
    madeBy: "Website made by",
  },
  legal: {
    notice: "Legal notice",
    privacy: "Privacy policy",
    cookies: "Cookie policy",
    note: "Legal information for GESTGROUP IT SERVICES S.L.",
    updated: "The text is in Spanish, as in the «Nota legal y política de cookies» on gestgroup.es.",
  },
  notFound: {
    title: "This page does not exist",
    text: "The link may be out of date. What you were looking for is probably on the home page.",
    back: "Go to the home page",
  },
  // El que segueix NO és del briefing. La cita és de l'Albert a la seva web actual (quienes-somos.php),
  // retallada on passa a parlar d'IT i polida de puntuació; els noms i els retrats, del PDF corporatiu; el
  // segon cognom i els càrrecs, de LinkedIn i de l'entrevista: s'han de confirmar. Les preguntes del
  // diagnòstic les hem escrit nosaltres a partir dels serveis del briefing: Gestgroup les ha de validar.
  people: {
    founderAlt: "Albert Giró, founder of Gestgroup",
    quote: "When I started Gestcost in 2010 as a communications analyst and manager, not even those closest to me believed in the project; only I did. Thanks to perseverance, to not giving up on your ideals and to listening closely to my clients, we have humbly reached where we are today.",
    title: "Who looks after you",
    items: [
      { name: "Albert Giró", role: "Founder", alt: "Portrait of Albert Giró" },
      { name: "Cristian Borrego", role: "Customer service", alt: "Portrait of Cristian Borrego" },
    ],
  },
  interview: {
    title: "Gestgroup, in its founder's words",
    text: "On the Gana & Sé Feliz podcast, Albert Giró explains how Gestcost began and why service comes before price. Interview in Spanish.",
    play: "Watch the interview",
    note: "The video loads from YouTube when you press play.",
    frameTitle: "Interview with Albert Giró on the Gana & Sé Feliz podcast",
  },
  diag: {
    meta: {
      title: "Communications check-up | Gestgroup",
      description: "Five questions to find out where to start getting your communications under control.",
    },
    teaser: {
      title: "How are your communications doing?",
      text: "Five questions and you will know where we would start.",
      cta: "Take the check-up",
    },
    title: "Your communications check-up",
    lead: "Five questions. At the end we tell you where we would start.",
    progress: "Question {n} of {total}",
    back: "Previous",
    questions: [
      {
        q: "How many lines or users does your company manage?",
        options: ["Fewer than 10", "Between 10 and 50", "Between 50 and 200", "More than 200"],
      },
      {
        q: "Who checks your operators' invoices?",
        options: ["Nobody checks them thoroughly", "Admin, when they can", "A dedicated person", "An external provider"],
      },
      {
        q: "When does the contract with your operator end?",
        options: ["In less than six months", "In six months to a year", "In more than a year", "I don't know"],
      },
      {
        q: "When there is an incident, how long does it take to get a reply?",
        options: ["Minutes", "Hours", "Days", "It depends on who I speak to"],
      },
      {
        q: "Who looks after technology in your company?",
        options: ["Nobody in particular", "An in-house technician", "A head of IT", "An external provider"],
      },
    ],
    result: {
      title: "This is where we would start",
      text: "Based on your answers, this is what can help you most. We go through it with you in 20 minutes.",
      fine: "You are on the right track. Even so, in 20 minutes we can check it with you against the data.",
      send: "Send my answers",
      again: "Take the check-up again",
      summary: "My check-up answers:",
    },
  },
};

export default en;
