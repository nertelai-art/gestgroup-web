// Textos en castellà. Són la referència de tipus: els altres idiomes han de tenir les mateixes claus.
// Surten de la presentació que Gestgroup va passar el 14-12-2026 («Presentación Gestgroup», a
// docs/presentacio-2026-12.md), que substitueix el briefing v2.1. S'hi han corregit errades evidents
// («hacía», «a evolucionado», «Outsorcing», «Holalfy») i s'hi ha tret el nom del client per a qui era.
// El que no és de la presentació (etiquetes d'accessibilitat, textos alternatius, la reserva, el
// formulari, el diagnòstic) hi diu.

import type { ServiceId, ServicePage } from "../types";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Optimización de costes informáticos · Gestcost | Gestgroup",
      description: "Analizamos tus facturas y optimizamos los costes del área de informática con métodos Lean y Kaizen. 33 % de ahorro medio.",
    },
    name: "Gestcost",
    word: "Cost",
    tagline: "Optimización de costes informáticos",
    intro:
      "Gestcost, con más de 20 años de experiencia en consultoría de Telecomunicaciones, evoluciona a Gestgroup para ofrecer la posibilidad de analizar, gestionar y optimizar costes del área de informática. Actualmente Gestcost ha evolucionado y tiene gran capacidad de analizar y optimizar el resto de costes de la vertiente de informática.",
    cardLink: "Ver Gestcost",
    image: "/images/gestcost.webp",
    // Els textos alternatius no són de la presentació: descriuen les seves fotos.
    imageAlt: "Una persona consulta el móvil sobre una mesa con informes",
    points: [
      {
        mark: "1",
        title: "Análisis",
        subtitle: "De las facturas",
        text: "Analizamos y asesoramos a las facturas de nuestro cliente hacia la óptima toma de decisiones sin perder servicio.",
      },
      {
        mark: "2",
        title: "Optimización",
        subtitle: "De los costes",
        text: "Optimización de costes de cualquier tipo de facturas con métodos Lean (optimización) y Kaizen (mejora continua).",
      },
      {
        mark: "%",
        title: "33 %",
        subtitle: "De ahorro medio",
        text: "Mejoramos su rendimiento económico en tiempo y dinero. 33 % de ahorro de media de todo el departamento.",
      },
    ],
    // Del PowerPoint original (diapositives 14, 15, 24 i 57). «Qué analizamos» és un títol nostre: la
    // diapositiva es diu «Price list» (resta de la plantilla) i no hi posem els mesos, que no s'entenen.
    blocks: [
      {
        kind: "steps",
        title: "¿Qué podemos hacer por vosotros?",
        figure: { value: 33, suffix: " %", label: "Ahorro medio" },
        items: [
          { title: "Análisis", text: "Identificamos áreas de mejora y ofrecemos recomendaciones estratégicas." },
          { title: "Ahorro", text: "Reducimos costes y mejoramos la rentabilidad con soluciones adaptadas." },
          { title: "Gestión", text: "Simplificamos operaciones para alcanzar objetivos de manera efectiva." },
          { title: "Negociación de contratos", text: "Maximizamos el valor en tus contratos con expertos en negociación." },
          { title: "Soporte al usuario", text: "Resolvemos tus problemas tecnológicos de forma rápida y eficiente." },
        ],
      },
      {
        kind: "audit",
        title: "¿En qué consiste el análisis gratuito?",
        heading: "Análisis gratuito de estudio de optimización de costes",
        paragraphs: [
          "Desde Gestgroup queremos comprometernos a realizar una auditoría de costes totalmente gratuita.",
          "Analizamos y optimizamos los costes del departamento de informática para reducir costes y ganar en inversión.",
        ],
        facts: ["El tiempo de dedicación aproximado serán 6 horas por parte del cliente.", "El tiempo de entrega del informe es de 1 mes."],
        phases: ["Recopilación de datos", "Análisis de la información", "Creación del informe", "Interpretación de resultados", "Consideraciones éticas"],
      },
      {
        kind: "cards",
        title: "Qué analizamos",
        items: [
          { title: "Comunicaciones", text: "Móvil, fijo y datos." },
          { title: "Material informático", text: "Compra de equipos informáticos, de elementos de red y de otros elementos informáticos." },
          { title: "Programas informáticos", text: "Gasto en desarrollo de programas y en análisis de mejoras en programas informáticos." },
        ],
      },
      {
        kind: "cards",
        title: "Frente al operador",
        items: [
          { title: "Agnósticos", text: "Somos agnósticos y negociamos siempre a favor de los intereses de nuestro cliente y no del operador." },
          { title: "Sin comisiones", text: "Nuestro valor está en el ahorro y la gestión siempre a favor de los intereses de nuestro cliente, no tenemos comisiones de ningún operador." },
        ],
      },
    ],
  },
  gesthelp: {
    meta: {
      title: "Soporte informático 24 horas para empresas | GestHelp",
      description: "Técnicos de nivel 1 rápidos y eficaces, sin permanencias y disponibles las 24 horas para las incidencias y peticiones de tu empresa.",
    },
    name: "GestHelp",
    word: "Help",
    tagline: "Mucho más que un HelpDesk",
    intro:
      "Desde Gestgroup queremos que tenga todas las herramientas posibles cubiertas y que cualquier incidente que haya en su compañía podamos asesorarle y solucionárselo lo más rápido posible. Dudas, incidencias, mantenimiento, para mantener la salud de su empresa en el mejor estado posible.",
    cardLink: "Ver GestHelp",
    image: "/images/gesthelp.webp",
    imageAlt: "Dos técnicos de soporte con auriculares atienden llamadas",
    points: [
      {
        mark: "S",
        title: "Técnicos",
        subtitle: "Avanzados",
        text: "Técnicos de Nivel 1 rápidos y eficaces. Preparados para ayudar a los usuarios en lo que necesiten.",
      },
      {
        mark: "O",
        title: "Económicos",
        subtitle: "Y sin permanencias",
        text: "Todo esto queremos ofrecer al precio más competitivo posible por el bien de nuestro cliente.",
      },
      {
        mark: "S",
        title: "Disponibles",
        subtitle: "24h del día",
        text: "Nuestro HelpDesk está a su disposición siempre y cuando lo necesite para incidencias y peticiones.",
      },
    ],
    blocks: [{ kind: "support" }],
  },
  gestmanager: {
    meta: {
      title: "Gestión del departamento de IT de tu empresa | GestManager",
      description: "Gestionamos el departamento de IT, optimizamos su infraestructura y guiamos la transformación digital de tu empresa.",
    },
    name: "GestManager",
    word: "Manager",
    tagline: "Management de su departamento IT",
    intro:
      "Durante todos estos años hemos adquirido conocimiento gestionando departamentos de forma interna y externa y queremos ofrecerle toda nuestra experiencia para ayudar a su empresa.",
    cardLink: "Ver GestManager",
    image: "/images/gestmanager.webp",
    imageAlt: "Un directivo habla por teléfono delante de su portátil",
    points: [
      {
        mark: "C",
        title: "Gestión",
        subtitle: "Del departamento IT",
        text: "Analizamos y asesoramos a nuestro cliente hacia la óptima toma de decisiones siempre pensando en el negocio.",
      },
      {
        mark: "I",
        title: "Optimización",
        subtitle: "De la infraestructura",
        text: "Optimizamos todos los procesos internos con estrategias de Lean aplicadas en IT y creamos nuevas estrategias.",
      },
      {
        mark: "O",
        title: "Transformación",
        subtitle: "Del negocio",
        text: "Le guiamos hacia la transformación digital de su empresa mucho más moderna, rentable y competitiva.",
      },
    ],
    // Del PowerPoint original (diapositiva 8). El títol és nostre.
    blocks: [
      {
        kind: "cards",
        title: "Cómo lo hacemos",
        items: [
          { title: "Management", text: "De su departamento IT. Servicios, costes y personal." },
          { title: "Lean", text: "De su infraestructura informática. Optimización de costes y procesos." },
          { title: "Kaizen", text: "Mantenimiento de los costes y mejora continua." },
        ],
      },
    ],
  },
  gestworld: {
    meta: {
      title: "Soporte IT internacional y gestión de facturas | GestWorld",
      description: "Gestión de facturas en cada país y soporte internacional en diferentes idiomas, 24 horas, los 365 días del año.",
    },
    name: "GestWorld",
    word: "World",
    tagline: "Internacionales y con la misma fiabilidad de siempre",
    intro:
      "Dar la misma calidad de España fuera de nuestras fronteras, se puede. Eso es lo que queremos ofrecer y demostrar a nuestros clientes mostrándoles que sus usuarios a nivel mundial serán atendidos de la misma manera y con la misma fiabilidad que en territorio nacional. Uno de los grandes retos de las compañías.",
    cardLink: "Ver GestWorld",
    image: "/images/gestworld.webp",
    imageAlt: "Mapa del mundo dibujado con puntos de luz",
    points: [
      {
        mark: "1",
        title: "Gestión",
        subtitle: "Mundial",
        text: "Analizaremos y gestionaremos sus facturas de cada país, indistintamente el operador que haya en cada región.",
      },
      {
        mark: "2",
        title: "Únicos",
        subtitle: "Y sin permanencias",
        text: "No nos importa el lugar, nos importan las personas y atenderle de una forma única. Somos parte de la compañía.",
      },
      {
        mark: "3",
        title: "Soporte",
        subtitle: "Internacional",
        text: "Diferentes idiomas, respuesta en 20 minutos y 24 horas disponibles los 365 días del año. Atención personalizada.",
      },
    ],
    // L'última diapositiva de la presentació. Les cinc paraules no es tradueixen: són el seu «gràcies» en cinc idiomes.
    blocks: [{ kind: "band", title: "Cruzando fronteras juntos", text: "Siempre contigo", words: ["Gracias", "Thank you", "Obrigado", "Danke", "شكراً"] }],
  },
};

const es = {
  meta: {
    title: "Consultoría de optimización de costes de IT | Gestgroup",
    description: "Optimizamos los costes y los recursos del departamento de informática: negociación, ahorro, reporting, proyectos y soporte las 24 horas, los 365 días del año.",
  },
  skip: "Saltar al contenido",
  nav: {
    label: "Navegación principal",
    about: "Quiénes somos",
    contact: "Contacto",
    // Del briefing v2.1: la reunió de 20 minuts és l'acció principal de tot el web (recuperada el 22-12-2026).
    cta: "Reserva 20 minutos",
    language: "Idioma",
    menu: "Menú",
    close: "Cerrar menú",
    themeLight: "Cambiar a tema claro",
    themeDark: "Cambiar a tema oscuro",
  },
  hero: {
    // L'etiqueta és la que porten les seves diapositives a la vora; la frase, el principi de «Compañía».
    eyebrow: "Especialistas en optimización",
    title: "Tu consultoría que piensa en el ahorro",
    lead: "Empresa especializada en optimización de costes y recursos de los departamentos de tecnología de la información.",
    keywords: ["Negociación", "Ahorro", "Reporting", "Soporte"],
    secondary: "Conoce nuestros servicios",
    // No és de la presentació: descriu la foto de la seva portada.
    photoAlt: "Perfil de un hombre fundido con el perfil de una ciudad",
  },
  help: {
    title: "Servicios",
    headingStart: "¿Qué podemos hacer nosotros para",
    headingHighlight: "ayudar",
    headingEnd: "a tu empresa?",
    text: "Gestgroup, empresa especializada en ahorro de costes, actualmente está diseñada para ofrecer servicios de optimización disminuyendo el gasto, optimizando los servicios y mejorando los procesos internos. Logrando así que los departamentos de informática sean mucho más rentables y productivos.",
    items: [
      { title: "Negociación,", text: "de todos los costes del departamento de informática." },
      { title: "Ahorro,", text: "de sus facturas del departamento de informática." },
      { title: "Reporting,", text: "mantenimiento de los costes y mejora continua." },
      { title: "Proyectos,", text: "para decidir y ejecutar la mejor decisión para el negocio." },
      { title: "Soporte,", text: "con técnicos especializados, 24 horas y los 365 días del año." },
    ],
  },
  // El títol d'aquest bloc és nostre: la presentació dedica una diapositiva a cada línia, sense portadella.
  lines: {
    title: "Nuestras líneas",
  },
  figures: {
    title: "Gestgroup en números",
    items: [
      { value: 26, prefix: "", suffix: "", label: "Empleados" },
      { value: 33, prefix: "", suffix: " %", label: "Ahorro medio" },
      { value: 25, prefix: "", suffix: "", label: "Años de experiencia" },
      { value: 100, prefix: "+", suffix: "", label: "Clientes fijos" },
    ],
    heading: "Presentes para ayudarle",
    text: "Tenemos la filosofía de estar constantemente pendientes de las necesidades de nuestro cliente ofreciendo transparencia y trato exclusivo para todos ellos. Un ADN que queremos transmitir a nuestros empleados y a quienes nos rodean. Gestgroup dispone de un equipo de especialistas con 25 años de experiencia a sus espaldas.",
  },
  support: {
    title: "Servicio soporte",
    // De més gran a més petit, com els sectors del seu gràfic.
    chart: [
      { value: "15.800", label: "usuarios" },
      { value: "6", label: "Operadores" },
      { value: "3", label: "SO" },
      { value: "20", label: "min" },
    ],
    chartLabel: "Gráfico del servicio de soporte: 15.800 usuarios, 6 operadores, 3 sistemas operativos y respuesta en 20 minutos",
    items: [
      { title: "Usuarios", text: "Damos servicio a más de 15.000 usuarios en todo el mundo." },
      { title: "Multipartners", text: "Habituados a trabajar con diferentes partners: Telefónica, Microsoft, Samsung, Holafly, SAP…" },
      { title: "Sistemas Operativos", text: "Damos Soporte a distintos SO como Android, iOS y Windows." },
      { title: "Tiempo de Respuesta", text: "Respuesta en un máximo de 20 minutos." },
    ],
  },
  // Gràfics amb DADES D'EXEMPLE (l'usuari els va demanar el 14-12-2026 per veure com quedarien). Cap xifra
  // d'aquí és de Gestgroup: s'han de canviar per les reals o treure la secció abans de publicar.
  charts: {
    title: "Resultados en cifras",
    donut: {
      title: "Reparto de los costes analizados",
      items: [
        { label: "Comunicaciones", value: 45 },
        { label: "Material informático", value: 30 },
        { label: "Programas informáticos", value: 25 },
      ],
    },
    bars: {
      title: "Ahorro medio por año",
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
      title: "Clientes activos",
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
    title: "Algunos de nuestros clientes",
  },
  value: {
    title: "Valor añadido",
    heading: "Toda nuestra experiencia, en sus manos",
    text: "Los beneficios que obtiene con Gestgroup superan con creces la inversión.",
    items: ["Management", "Optimización", "Mentoring", "Help"],
    cta: "Contacta con nuestros asesores para más información.",
    // No és de la presentació: descriu la seva foto.
    photoAlt: "Apretón de manos sobre un fondo de gráficos y edificios",
  },
  servicePages,
  about: {
    meta: {
      title: "Quiénes somos · Consultoría de IT en Girona | Gestgroup",
      description: "Empresa especializada en optimización de costes y recursos de los departamentos de tecnología de la información. Más de 25 años de experiencia.",
    },
    title: "Quiénes somos",
    label: "Compañía",
    side: "Optimización",
    // No és de la presentació: descriu la seva foto.
    photoAlt: "Vista aérea de un edificio con una rampa en espiral",
    paragraphs: [
      "Gestgroup, empresa especializada en optimización de costes y recursos de los departamentos de tecnología de la información, nace de la actual división Gestcost, especialistas en optimización y gestión en comunicaciones.",
      "En nuestros clientes detectamos la importancia de optimizar costes en diversas áreas de los departamentos de informática. Es por eso que decidimos ampliar nuestros servicios con el fin de mejorar el gasto del departamento de IT y automatización de procesos internos que ayuden a mejorar la eficiencia de la compañía.",
      "Gestgroup presta servicios de auditoría, consultoría, asesoramiento, soporte al usuario y desarrollo en el sector IT, principalmente para empresas y multinacionales, nacionales e internacionales.",
      "Con más de 25 años de experiencia en el sector, nuestra compañía tiene como misión mejorar la eficiencia en la productividad y reducir costes, aumentando de forma continuada el valor de los departamentos de sistemas.",
    ],
    // Del PowerPoint original (diapositives 2 i 6).
    growing: {
      title: "Creciendo juntos",
      text: "Desde Gestgroup ayudamos a las empresas a alcanzar su máximo potencial en gestión y optimización gracias a nuestro conocimiento y nuestra experiencia de todos estos años a servicio de nuestros clientes.",
    },
    vision: {
      title: "Visión",
      text: "Nos esforzamos por ser líderes globales en la optimización de costes y recursos de TI, ofreciendo soluciones innovadoras que impulsen la competitividad de nuestros clientes. Buscamos ser el socio preferido de empresas y multinacionales que desean maximizar el valor de sus inversiones en tecnología y mejorar su rendimiento a largo plazo.",
    },
    mission: {
      title: "Misión",
      text: "En Gestgroup, nos dedicamos a mejorar la eficiencia y reducir costes en los departamentos de tecnología de la información. Nuestro objetivo es aumentar el valor de los sistemas informáticos de nuestros clientes mediante servicios especializados de auditoría, consultoría y desarrollo, adaptados a las necesidades específicas de cada empresa.",
    },
    history: {
      title: "Historia de la compañía",
      items: [
        {
          // La presentació deia 2000; el fundador (a la seva web), el LinkedIn de l'empresa i el briefing diuen 2010.
          when: "2010",
          label: "Nace Gestcost",
          text: "Fundada en 2010, Gestcost fue fundada para asesorar y optimizar los costes telefónicos de las empresas, consiguiendo así nuestros primeros éxitos en gestión y ahorro telefónico.",
        },
        {
          when: "2012",
          label: "Crecimiento",
          text: "Fuimos creciendo y nosotros mejorando en nuestra gestión y en la calidad del servicio. Gestión, ahorro y Soporte al usuario.",
        },
        {
          when: "2013",
          label: "Gestión medianas empresas",
          text: "Poco a poco fue creciendo nuestra cartera y nuestros servicios con la ayuda de nuestros conocimientos y la confianza de nuestros clientes.",
        },
        {
          when: "2015",
          label: "Gestión grandes empresas",
          text: "Con el tiempo empiezan a venir nuevos retos, nuevas empresas y nuevos proyectos, aumentando así nuestro valor y nuestro equipo.",
        },
        {
          when: "2020",
          label: "Covid",
          text: "Expansión de nuestro departamento de atención al usuario a nivel mundial atendiendo a más de 15.000 usuarios.",
        },
        {
          when: "2026",
          label: "Evolución",
          text: "Ampliación de los servicios de Gestión de todo el departamento de IT, Outsourcing y mentoría. Ofreciendo así servicios de valor a nuestros clientes.",
        },
      ],
    },
    advisors: {
      label: "¿Necesita más información?",
      title: "Asesores especializados",
      text: "Disponemos de asesores especializados que le asesorarán en todo lo que necesite en cualquier punto del mundo.",
      note: "Siempre atentos para ayudarte",
    },
  },
  contact: {
    meta: {
      title: "Contacto · Reserva 20 minutos | Gestgroup",
      description: "Reserva una reunión de 20 minutos o escríbenos. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      // Titular i text del briefing v2.1 (9.1).
      title: "Reserva 20 minutos con nosotros",
      text: "Elige el día y la hora. En 20 minutos sabrás qué te podemos aportar y con qué precio orientativo. Recibirás la confirmación por email con el enlace a la videollamada.",
      mobile: "Ver disponibilidad",
      // Només es veu mentre Gestgroup no ens passa la seva pàgina de Microsoft Bookings.
      frameTitle: "Calendario de reservas de Gestgroup",
      pending: "Aquí irá el calendario de Microsoft Bookings de Gestgroup. Mientras tanto, llámanos o escríbenos.",
      // La reserva amb el nostre disseny (BookingFlow). No és de la presentació: és una simulació nostra (11-12-2026).
      flow: {
        demo: "Demostración",
        demoNote: "Así será la reserva cuando conectemos el calendario de Gestgroup. De momento no reserva nada: para quedar ahora, llámanos o escríbenos.",
        steps: [
          "Tema",
          "Día y hora",
          "Tus datos",
          "Confirmación",
        ],
        topicTitle: "¿De qué quieres hablar?",
        topicText: "Puedes elegir más de uno. Así llegamos a la reunión con lo tuyo preparado.",
        fromDiagnosis: "Según tu diagnóstico",
        dayTitle: "Elige día y hora",
        dayText: "Reunión de 20 minutos, hora de Madrid.",
        pickDay: "Elige un día para ver las horas libres.",
        prevWeek: "Semana anterior",
        nextWeek: "Semana siguiente",
        detailsTitle: "¿A quién esperamos?",
        detailsText: "Solo lo necesario para enviarte la invitación.",
        back: "Anterior",
        next: "Continuar",
        submit: "Reservar",
        doneTitle: "Así quedará tu reserva",
        nextTitle: "Qué pasa después",
        nextSteps: [
          "Te llega la invitación por email, con el enlace a la videollamada.",
          "Se añade a tu calendario; desde el mismo correo puedes cambiarla o anularla.",
          "Quien te atiende llega con tu tema y tus respuestas ya leídos.",
        ],
        again: "Probar otra vez",
        errors: {
          topic: "Elige un tema.",
          slot: "Elige un día y una hora.",
          details: "Revisa tu nombre, tu empresa y el email.",
        },
      },
    },
    // Títols de les dades de contacte: no són de la presentació, només etiqueten el telèfon, el correu i l'adreça.
    formTitle: "Escríbenos",
    phoneTitle: "Teléfono",
    emailTitle: "Email",
    addressTitle: "Dirección",
    form: {
      name: "Nombre",
      company: "Empresa",
      role: "Cargo",
      email: "Email",
      phone: "Teléfono",
      lines: "Nº aproximado de líneas o usuarios",
      service: "Servicio de interés",
      serviceChoose: "Elige una opción",
      serviceHint: "puedes marcar más de uno",
      serviceUnknown: "No lo sé aún",
      message: "Mensaje",
      optional: "opcional",
      privacy: "Acepto la",
      privacyLink: "política de privacidad",
      submit: "Enviar",
      sending: "Enviando…",
      success: "Gracias. Hemos recibido tu solicitud y te contactaremos en menos de 24 horas laborables.",
      again: "Enviar otra solicitud",
      errors: {
        name: "Escribe tu nombre.",
        company: "Escribe el nombre de la empresa.",
        email: "Revisa el email: falta la @ o el dominio.",
        phone: "Escribe un teléfono: solo números, espacios y el signo +.",
        lines: "Escribe un número, sin letras.",
        service: "Elige un servicio.",
        privacy: "Necesitamos que aceptes la política de privacidad.",
        server: "No se ha podido enviar. Inténtalo de nuevo o llámanos al 931 156 344.",
      },
    },
  },
  footer: {
    tagline: "Tu consultoría que piensa en el ahorro",
    services: "Servicios",
    company: "Empresa",
    contact: "Contacto",
    legal: "Legal",
    rights: "Todos los derechos reservados.",
    top: "Volver arriba",
    madeBy: "Web hecha por",
  },
  legal: {
    notice: "Aviso legal",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    note: "Información legal de GESTGROUP IT SERVICES S.L.",
    updated: "Texto de la «Nota legal y política de cookies» de gestgroup.es.",
  },
  notFound: {
    title: "Esta página no existe",
    text: "Puede que el enlace sea antiguo. Lo que buscabas seguramente está en la página principal.",
    back: "Ir al inicio",
  },
  // El que segueix NO és de la presentació. Els noms i els retrats són els de la seva diapositiva de
  // contacte (els mòbils i els correus personals no es publiquen); els càrrecs, de LinkedIn i de
  // l'entrevista: s'han de confirmar. Les preguntes del diagnòstic les hem escrit nosaltres: Gestgroup
  // les ha de validar.
  people: {
    items: [
      { name: "Albert Giró", role: "Fundador", alt: "Retrato de Albert Giró" },
      { name: "Cristian Borrego", role: "Atención al cliente", alt: "Retrato de Cristian Borrego" },
    ],
  },
  interview: {
    title: "Gestgroup, contado por su fundador",
    text: "Albert Giró explica en el pódcast Gana & Sé Feliz cómo nació Gestcost y por qué el servicio va antes que el precio.",
    play: "Ver la entrevista",
    note: "El vídeo se carga desde YouTube al pulsar.",
    frameTitle: "Entrevista a Albert Giró en el pódcast Gana & Sé Feliz",
  },
  diag: {
    meta: {
      title: "Diagnóstico en cinco preguntas | Gestgroup",
      description: "Cinco preguntas para saber por dónde empezar a optimizar los costes y el soporte de tu empresa.",
    },
    teaser: {
      title: "¿Por dónde puede mejorar tu empresa?",
      text: "Cinco preguntas y sabrás por dónde empezaríamos.",
      cta: "Haz el diagnóstico",
    },
    title: "Diagnóstico en cinco preguntas",
    lead: "Cinco preguntas. Al acabar te decimos por dónde empezaríamos.",
    progress: "Pregunta {n} de {total}",
    back: "Anterior",
    questions: [
      {
        q: "¿Cuántas líneas o usuarios gestiona tu empresa?",
        options: ["Menos de 10", "Entre 10 y 50", "Entre 50 y 200", "Más de 200"],
      },
      {
        q: "¿Quién revisa las facturas de tus operadores?",
        options: ["Nadie las revisa a fondo", "Administración, cuando puede", "Una persona dedicada", "Un proveedor externo"],
      },
      {
        q: "¿Cuándo vence el contrato con tu operador?",
        options: ["En menos de seis meses", "Entre seis meses y un año", "Dentro de más de un año", "No lo sé"],
      },
      {
        q: "Cuando hay una incidencia, ¿cuánto tardan en responderte?",
        options: ["Minutos", "Horas", "Días", "Depende de con quién hable"],
      },
      {
        q: "¿Quién lleva la tecnología en tu empresa?",
        options: ["Nadie en concreto", "Un técnico interno", "Un responsable de informática", "Un proveedor externo"],
      },
    ],
    result: {
      title: "Por aquí empezaríamos",
      text: "Según tus respuestas, esto es lo que más te puede ayudar. Lo vemos contigo en una reunión.",
      fine: "Lo tienes bien encaminado. Aun así, lo contrastamos contigo con datos en una reunión.",
      send: "Enviar mis respuestas",
      again: "Repetir el diagnóstico",
      summary: "Mis respuestas al diagnóstico:",
    },
  },
};

export default es;
export type Dictionary = typeof es;
