// Traducció nostra a l'anglès dels textos de la presentació que Gestgroup va passar el 14-12-2026 (que
// només els porta en castellà; vegeu es.ts i docs/presentacio-2026-12.md). Gestgroup l'ha de validar.

import type { ServiceId, ServicePage } from "../types";
import type { Dictionary } from "./es";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · IT cost optimisation | Gestgroup",
      description: "We analyse your invoices and optimise the costs of the IT area with Lean and Kaizen methods. 33% average savings.",
    },
    name: "Gestcost",
    word: "Cost",
    tagline: "IT cost optimisation",
    intro:
      "Gestcost, with more than 20 years of experience in telecommunications consultancy, evolves into Gestgroup to offer the possibility of analysing, managing and optimising the costs of the IT area. Today Gestcost has evolved and has a great capacity to analyse and optimise the rest of the costs on the IT side.",
    cardLink: "See Gestcost",
    image: "/images/gestcost.webp",
    imageAlt: "A person checks their phone over a table covered with reports",
    points: [
      {
        mark: "1",
        title: "Analysis",
        subtitle: "Of the invoices",
        text: "We analyse our client's invoices and advise them towards the best decision-making without losing service.",
      },
      {
        mark: "2",
        title: "Optimisation",
        subtitle: "Of the costs",
        text: "Cost optimisation for any type of invoice with Lean (optimisation) and Kaizen (continuous improvement) methods.",
      },
      {
        mark: "%",
        title: "33%",
        subtitle: "Average savings",
        text: "We improve your economic performance in time and money. 33% average savings across the whole department.",
      },
    ],
    // Del PowerPoint original (diapositives 14, 15, 24 i 57). «What we analyse» és un títol nostre: la
    // diapositiva es diu «Price list» (resta de la plantilla) i no hi posem els mesos, que no s'entenen.
    blocks: [
      {
        kind: "steps",
        title: "What can we do for you?",
        figure: { value: 33, suffix: "%", label: "Average savings" },
        items: [
          { title: "Analysis", text: "We identify areas for improvement and offer strategic recommendations." },
          { title: "Savings", text: "We reduce costs and improve profitability with tailored solutions." },
          { title: "Management", text: "We simplify operations to achieve objectives effectively." },
          { title: "Contract negotiation", text: "We maximise the value of your contracts with experts in negotiation." },
          { title: "User support", text: "We resolve your technology problems quickly and efficiently." },
        ],
      },
      {
        kind: "audit",
        title: "What does the free analysis consist of?",
        heading: "Free cost optimisation study analysis",
        paragraphs: [
          "At Gestgroup we want to commit to carrying out a completely free cost audit.",
          "We analyse and optimise the IT department's costs to reduce costs and gain in investment.",
        ],
        facts: ["The client will need to dedicate approximately 6 hours.", "The report is delivered within 1 month."],
        phases: ["Data collection", "Analysis of the information", "Creation of the report", "Interpretation of results", "Ethical considerations"],
      },
      {
        kind: "cards",
        title: "What we analyse",
        items: [
          { title: "Communications", text: "Mobile, landline and data." },
          { title: "IT equipment", text: "Purchase of IT equipment, network components and other IT items." },
          { title: "Software", text: "Spend on software development and on analysing improvements to software." },
        ],
      },
      {
        kind: "cards",
        title: "Facing the operator",
        items: [
          { title: "Agnostic", text: "We are agnostic and always negotiate in favour of our client's interests and not the operator's." },
          { title: "No commissions", text: "Our value lies in savings and management, always in favour of our client's interests; we take no commissions from any operator." },
        ],
      },
    ],
  },
  gesthelp: {
    meta: {
      title: "GestHelp · Much more than a HelpDesk | Gestgroup",
      description: "Fast, effective level 1 technicians, with no minimum term and available 24 hours a day for your company's incidents and requests.",
    },
    name: "GestHelp",
    word: "Help",
    tagline: "Much more than a HelpDesk",
    intro:
      "At Gestgroup we want you to have every possible tool covered, and for any incident in your company we want to be able to advise you and resolve it as quickly as possible. Queries, incidents, maintenance, to keep your company's health in the best possible condition.",
    cardLink: "See GestHelp",
    image: "/images/gesthelp.webp",
    imageAlt: "Two support technicians wearing headsets take calls",
    points: [
      {
        mark: "S",
        title: "Technicians",
        subtitle: "Advanced",
        text: "Fast, effective level 1 technicians. Ready to help users with whatever they need.",
      },
      {
        mark: "O",
        title: "Economical",
        subtitle: "And with no minimum term",
        text: "We want to offer all this at the most competitive price possible, for the good of our client.",
      },
      {
        mark: "S",
        title: "Available",
        subtitle: "24 hours a day",
        text: "Our HelpDesk is at your disposal whenever you need it for incidents and requests.",
      },
    ],
    blocks: [{ kind: "support" }],
  },
  gestmanager: {
    meta: {
      title: "GestManager · Management of your IT department | Gestgroup",
      description: "We manage the IT department, optimise its infrastructure and guide your company's digital transformation.",
    },
    name: "GestManager",
    word: "Manager",
    tagline: "Management of your IT department",
    intro:
      "Over all these years we have gained knowledge managing departments both internally and externally, and we want to offer you all our experience to help your company.",
    cardLink: "See GestManager",
    image: "/images/gestmanager.webp",
    imageAlt: "An executive talks on the phone in front of his laptop",
    points: [
      {
        mark: "C",
        title: "Management",
        subtitle: "Of the IT department",
        text: "We analyse and advise our client towards the best decision-making, always with the business in mind.",
      },
      {
        mark: "I",
        title: "Optimisation",
        subtitle: "Of the infrastructure",
        text: "We optimise all internal processes with Lean strategies applied to IT and create new strategies.",
      },
      {
        mark: "O",
        title: "Transformation",
        subtitle: "Of the business",
        text: "We guide you towards the digital transformation of your company, making it far more modern, profitable and competitive.",
      },
    ],
    // Del PowerPoint original (diapositiva 8). El títol és nostre.
    blocks: [
      {
        kind: "cards",
        title: "How we do it",
        items: [
          { title: "Management", text: "Of your IT department. Services, costs and staff." },
          { title: "Lean", text: "Of your IT infrastructure. Optimisation of costs and processes." },
          { title: "Kaizen", text: "Cost maintenance and continuous improvement." },
        ],
      },
    ],
  },
  gestworld: {
    meta: {
      title: "GestWorld · International, with the same reliability | Gestgroup",
      description: "Invoice management in every country and international support in different languages, 24 hours a day, 365 days a year.",
    },
    name: "GestWorld",
    word: "World",
    tagline: "International, with the same reliability as ever",
    intro:
      "Delivering the same quality as in Spain beyond our borders can be done. That is what we want to offer and prove to our clients, showing them that their users worldwide will be looked after in the same way and with the same reliability as on national territory. One of the great challenges for companies.",
    cardLink: "See GestWorld",
    image: "/images/gestworld.webp",
    imageAlt: "World map drawn with points of light",
    points: [
      {
        mark: "1",
        title: "Management",
        subtitle: "Worldwide",
        text: "We will analyse and manage your invoices from every country, whichever operator there is in each region.",
      },
      {
        mark: "2",
        title: "Unique",
        subtitle: "And with no minimum term",
        text: "The place does not matter to us; what matters is people and looking after you in a unique way. We are part of the company.",
      },
      {
        mark: "3",
        title: "Support",
        subtitle: "International",
        text: "Different languages, a response in 30 min and available 24 hours a day, 365 days a year. Personalised attention.",
      },
    ],
    // L'última diapositiva de la presentació. Les cinc paraules no es tradueixen: són el seu «gràcies» en cinc idiomes.
    blocks: [{ kind: "band", title: "Crossing borders together", text: "Always with you", words: ["Gracias", "Thank you", "Obrigado", "Danke", "شكراً"] }],
  },
};

const en: Dictionary = {
  meta: {
    title: "Gestgroup · Your consultancy that thinks about savings",
    description: "We optimise the costs and resources of the IT department: negotiation, savings, reporting, projects and support 24 hours a day, 365 days a year.",
  },
  skip: "Skip to content",
  nav: {
    label: "Main navigation",
    about: "About us",
    contact: "Contact",
    cta: "Talk to an adviser",
    language: "Language",
    menu: "Menu",
    close: "Close menu",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
  },
  hero: {
    // L'etiqueta és la que porten les seves diapositives a la vora; la frase, el principi de «Company».
    eyebrow: "Optimisation specialists",
    title: "Your consultancy that thinks about savings",
    lead: "A company specialising in optimising the costs and resources of information technology departments.",
    keywords: ["Negotiation", "Savings", "Reporting", "Support"],
    secondary: "Discover our services",
    photoAlt: "Profile of a man blended with a city skyline",
  },
  help: {
    title: "Services",
    headingStart: "What can we do to",
    headingHighlight: "help",
    headingEnd: "your company?",
    text: "Gestgroup, a company specialising in cost savings, is currently designed to offer optimisation services by reducing spend, optimising services and improving internal processes. In this way IT departments become far more profitable and productive.",
    items: [
      { title: "Negotiation,", text: "of all the IT department's costs." },
      { title: "Savings,", text: "on your IT department's invoices." },
      { title: "Reporting,", text: "cost maintenance and continuous improvement." },
      { title: "Projects,", text: "to choose and carry out the best decision for the business." },
      { title: "Support,", text: "with specialist technicians, 24 hours a day, 365 days a year." },
    ],
  },
  lines: {
    title: "Our lines",
  },
  figures: {
    title: "Gestgroup in numbers",
    items: [
      { value: 26, prefix: "", suffix: "", label: "Employees" },
      { value: 33, prefix: "", suffix: "%", label: "Average savings" },
      { value: 25, prefix: "", suffix: "", label: "Years of experience" },
      { value: 100, prefix: "+", suffix: "", label: "Regular clients" },
    ],
    heading: "Here to help you",
    text: "Our philosophy is to be constantly attentive to our client's needs, offering transparency and exclusive treatment to all of them. A DNA we want to pass on to our employees and to those around us. Gestgroup has a team of specialists with 25 years of experience behind them.",
  },
  support: {
    title: "Support service",
    chart: [
      { value: "15,800", label: "users" },
      { value: "6", label: "Operators" },
      { value: "3", label: "OS" },
      { value: "30", label: "min" },
    ],
    chartLabel: "Chart of the support service: 15,800 users, 6 operators, 3 operating systems and 30 minutes to resolution",
    items: [
      { title: "Users", text: "We serve more than 15,000 users around the world." },
      { title: "Multi-partner", text: "Used to working with different partners: Telefónica, Microsoft, Samsung, Holafly, SAP…" },
      { title: "Operating systems", text: "We support different OS such as Android, iOS and Windows." },
      { title: "Resolution time", text: "Average resolution time for clients: 30 minutes." },
    ],
  },
  // Gràfics amb DADES D'EXEMPLE (l'usuari els va demanar el 14-12-2026 per veure com quedarien). Cap xifra
  // d'aquí és de Gestgroup: s'han de canviar per les reals o treure la secció abans de publicar.
  charts: {
    title: "Results in figures",
    demo: "Sample data",
    note: "These figures are samples, to show how the charts would look. They will be replaced with Gestgroup's real data.",
    donut: {
      title: "Breakdown of the costs analysed",
      items: [
        { label: "Communications", value: 45 },
        { label: "IT equipment", value: 30 },
        { label: "Software", value: 25 },
      ],
    },
    bars: {
      title: "Average saving per year",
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
      title: "Active clients",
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
    title: "Some of our clients",
  },
  value: {
    title: "Added value",
    heading: "All our experience, in your hands",
    text: "The benefits you obtain with Gestgroup far exceed the investment.",
    items: ["Management", "Optimisation", "Mentoring", "Help"],
    cta: "Contact our advisers for more information.",
    photoAlt: "Handshake over a background of charts and buildings",
  },
  servicePages,
  about: {
    meta: {
      title: "About us | Gestgroup",
      description: "A company specialising in optimising the costs and resources of information technology departments. More than 25 years of experience.",
    },
    title: "About us",
    label: "Company",
    side: "Optimisation",
    photoAlt: "Aerial view of a building with a spiral ramp",
    paragraphs: [
      "Gestgroup, a company specialising in optimising the costs and resources of information technology departments, was born out of the current Gestcost division, specialists in communications optimisation and management.",
      "With our clients we identified the importance of optimising costs in various areas of IT departments. That is why we decided to extend our services in order to improve the IT department's spend and the automation of internal processes that help improve the company's efficiency.",
      "Gestgroup provides auditing, consultancy, advisory, user support and development services in the IT sector, mainly for companies and multinationals, national and international.",
      "With more than 25 years of experience in the sector, our company's mission is to improve efficiency in productivity and reduce costs, continuously increasing the value of systems departments.",
    ],
    // Del PowerPoint original (diapositives 2 i 6).
    growing: {
      title: "Growing together",
      text: "At Gestgroup we help companies reach their full potential in management and optimisation thanks to our knowledge and our experience over all these years at the service of our clients.",
    },
    vision: {
      title: "Vision",
      text: "We strive to be global leaders in optimising IT costs and resources, offering innovative solutions that boost our clients' competitiveness. We seek to be the preferred partner of companies and multinationals that want to maximise the value of their technology investments and improve their long-term performance.",
    },
    mission: {
      title: "Mission",
      text: "At Gestgroup, we are dedicated to improving efficiency and reducing costs in information technology departments. Our aim is to increase the value of our clients' IT systems through specialised auditing, consultancy and development services, adapted to the specific needs of each company.",
    },
    history: {
      title: "Company history",
      items: [
        {
          when: "2000",
          label: "Gestcost is born",
          text: "Founded in 2000, Gestcost was set up to advise companies on their telephone costs and optimise them, achieving our first successes in telephone management and savings.",
        },
        {
          when: "2012",
          label: "Growth",
          text: "We kept growing and improving our management and the quality of the service. Management, savings and user support.",
        },
        {
          when: "2013",
          label: "Managing medium-sized companies",
          text: "Little by little our portfolio and our services grew with the help of our knowledge and the trust of our clients.",
        },
        {
          when: "2015",
          label: "Managing large companies",
          text: "Over time new challenges, new companies and new projects start to arrive, increasing our value and our team.",
        },
        {
          when: "2020",
          label: "Covid",
          text: "Expansion of our user support department worldwide, serving more than 15,000 users.",
        },
        {
          when: "2026",
          label: "Evolution",
          text: "Extension of the services to management of the whole IT department, outsourcing and mentoring. In this way we offer valuable services to our clients.",
        },
      ],
    },
    advisors: {
      label: "Need more information?",
      title: "Specialist advisers",
      text: "We have specialist advisers who will advise you on everything you need, anywhere in the world.",
      note: "Always on hand to help you",
    },
  },
  contact: {
    meta: {
      title: "Contact | Gestgroup",
      description: "Talk to our specialist advisers: book a meeting or write to us. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      title: "Book a meeting with our advisers",
      text: "Choose the day and time. You will receive confirmation by email with the link to the video call.",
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
      serviceHint: "you can tick more than one",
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
    tagline: "Your consultancy that thinks about savings",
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
  // El que segueix NO és de la presentació (vegeu es.ts): els noms i els retrats són els de la seva
  // diapositiva de contacte; els càrrecs s'han de confirmar. Les preguntes del diagnòstic les hem escrit
  // nosaltres: Gestgroup les ha de validar.
  people: {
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
      title: "Check-up in five questions | Gestgroup",
      description: "Five questions to find out where to start optimising your company's costs and support.",
    },
    teaser: {
      title: "Where can your company improve?",
      text: "Five questions and you will know where we would start.",
      cta: "Take the check-up",
    },
    title: "Check-up in five questions",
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
      text: "Based on your answers, this is what can help you most. We go through it with you in a meeting.",
      fine: "You are on the right track. Even so, we check it with you against the data in a meeting.",
      send: "Send my answers",
      again: "Take the check-up again",
      summary: "My check-up answers:",
    },
  },
};

export default en;
