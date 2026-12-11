// Textos en castellà. Són la referència de tipus: el català ha de tenir les mateixes claus.
// Surten literals del briefing v2.1 de Gestgroup (docs/briefing-v2.1.md): no s'amplien ni es retoquen.
// El que no és del briefing (etiquetes d'accessibilitat, textos alternatius, errors del formulari) hi diu.

import type { ServiceId, ServicePage } from "../types";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · Eficiencia económica en las comunicaciones | Gestgroup",
      description: "Negociación con operadores, gestión de facturas y revisión de tarifas para que tu empresa pague lo justo por su conectividad.",
    },
    name: "Gestcost",
    tagline: "Eficiencia económica en las comunicaciones",
    cardText: "Paga lo justo a tus operadores y mantenlo en el tiempo.",
    cardLink: "Ver Gestcost",
    image: "/images/servicio-gestor.webp",
    imageAlt: "Dos personas revisan datos en un portátil durante una reunión",
    hero: {
      title: "Paga lo justo por tu conectividad",
      subtitle: "Negociamos, revisamos y controlamos lo que pagas a tus operadores.",
    },
    sections: [
      {
        kind: "cards",
        title: "Servicios",
        items: [
          { title: "Negociación con operadores", text: "Conseguimos las mejores condiciones cuando vence tu contrato." },
          { title: "Gestión de facturas", text: "Revisamos tus facturas cada día y cada mes. Ningún error se queda sin reclamar." },
          { title: "Eficiencia económica", text: "En 2 o 3 meses revisamos tus facturas y detectamos dónde mejorar tus tarifas." },
        ],
        note: ["Cada servicio se puede contratar por separado o en conjunto."],
      },
      {
        kind: "list",
        title: "Qué obtienes",
        items: ["Una factura que entiendes y controlas.", "Contratos ajustados a tu uso real.", "Un único interlocutor ante el operador."],
      },
      { kind: "statement", title: "Honorarios vinculados a resultados", text: "Si tu empresa no gana, nosotros tampoco." },
    ],
    closing: "¿Cuánto estás pagando de más?",
  },
  gesthelp: {
    meta: {
      title: "GestHelp · Soporte de comunicaciones 24/7 | Gestgroup",
      description: "Soporte de líneas, dispositivos y operadores 24/7, con respuesta en un máximo de 20 minutos.",
    },
    name: "GestHelp",
    tagline: "Soporte de comunicaciones 24/7",
    cardText: "Respuesta en 20 minutos, cualquier día, a cualquier hora.",
    cardLink: "Ver GestHelp",
    image: "/images/servicio-soporte.webp",
    imageAlt: "Técnica de soporte con auriculares atendiendo una llamada",
    hero: {
      title: "Tus comunicaciones, siempre funcionando",
      subtitle: "Soporte 24/7 con respuesta en un máximo de 20 minutos.",
    },
    sections: [
      {
        kind: "cards",
        title: "Servicios",
        items: [
          {
            title: "Soporte 24/7",
            text: "Resolvemos las incidencias de tus líneas, dispositivos y conectividad, los 365 días del año. Respuesta garantizada en 20 minutos.",
          },
          { title: "Gestión con el operador", text: "Altas, bajas, cambios, terminales y reclamaciones: hablamos con el operador por ti." },
          { title: "Orden en tu soporte", text: "Si la gestión de incidencias es un caos, la ordenamos." },
        ],
        note: [],
      },
      {
        kind: "list",
        title: "Por qué GestHelp",
        items: [
          "Respuesta en 20 minutos, por escrito.",
          "Sin contratar ni formar personal.",
          "Adaptado a tu número de usuarios.",
          "Y, como consecuencia, una factura más eficiente.",
        ],
      },
    ],
    closing: "Deja el soporte en buenas manos",
  },
  gestmentoring: {
    meta: {
      title: "GestMentoring · Formamos a tu próximo responsable de IT | Gestgroup",
      description: "Acompañamos a tu técnico de IT hasta que pueda asumir la responsabilidad de IT de tu empresa.",
    },
    name: "GestMentoring",
    tagline: "Tu técnico, tu próximo responsable de IT",
    cardText: "Preparamos a tu equipo interno para que asuma el control.",
    cardLink: "Ver GestMentoring",
    image: "/images/servicio-innova.webp",
    imageAlt: "Equipo de trabajo reunido alrededor de una mesa con portátiles",
    hero: {
      title: "Tu próximo responsable de IT ya trabaja contigo",
      subtitle: "Acompañamos a tu técnico hasta que pueda asumir el rol.",
    },
    sections: [
      {
        kind: "list",
        title: "Para quién es",
        items: ["Empresas con un técnico de IT con potencial.", "Empresas que prefieren formar talento interno antes que contratar fuera."],
      },
      {
        kind: "list",
        title: "Qué aporta",
        items: [
          "Tu técnico aprende a gestionar proveedores, presupuestos y prioridades.",
          "Habla el idioma de la dirección.",
          "Tu empresa gana un responsable que ya conoce el negocio.",
        ],
      },
      { kind: "statement", title: "Cómo funciona", text: "Programa individual, sesiones semanales, principalmente en línea." },
    ],
    closing: "Invierte en quien ya conoce tu negocio",
  },
};

const es = {
  meta: {
    title: "Gestgroup · Especialistas en comunicaciones de empresa",
    description: "Negociamos con tus operadores, controlamos tus facturas y damos soporte 24/7 con respuesta en 20 minutos. Reserva 20 minutos con nosotros.",
  },
  skip: "Saltar al contenido",
  nav: {
    label: "Navegación principal",
    about: "Quiénes somos",
    contact: "Contacto",
    cta: "Reserva 20 minutos",
    language: "Idioma",
    menu: "Menú",
    close: "Cerrar menú",
    themeLight: "Cambiar a tema claro",
    themeDark: "Cambiar a tema oscuro",
  },
  hero: {
    titleStart: "Gestores de",
    titleHighlight: "tranquilidad",
    titleEnd: "para tus comunicaciones",
    lead: "Negociamos con tus operadores, controlamos tus facturas y resolvemos tus incidencias. Tú te dedicas a tu negocio.",
    cta: "Reserva 20 minutos",
    secondary: "Conoce nuestros servicios",
    // No és del briefing: descriu la foto del cercle (és una de les del seu model de pàgines).
    photoAlt: "Dos personas revisan sobre la mesa un informe con gráficos",
  },
  services: {
    title: "Tres formas de ayudarte",
    note: "Contrata cada servicio por separado o la línea completa.",
  },
  why: {
    title: "Especialistas, no generalistas",
    // No és del briefing: descriu la foto (del seu model de pàgines).
    photoAlt: "Una profesional mira por el ventanal de una oficina",
    items: [
      { title: "Solo comunicaciones.", text: "Preferimos ser los mejores en una cosa." },
      { title: "De tu lado.", text: "Defendemos tus intereses ante los operadores." },
      { title: "Siempre disponibles.", text: "24/7, los 365 días del año, respuesta en 20 minutos." },
      { title: "A tu medida.", text: "Contratas solo lo que necesitas." },
    ],
  },
  figures: {
    title: "Cifras clave",
    items: [
      { value: 25, prefix: "+", suffix: "", label: "años en comunicaciones de empresa" },
      { value: 100, prefix: "+", suffix: "", label: "clientes" },
      { value: 33, prefix: "", suffix: " %", label: "reducción media del gasto en comunicaciones" },
      { value: 20, prefix: "", suffix: " min", label: "tiempo máximo de respuesta, 24/7" },
    ],
  },
  start: {
    title: "20 minutos para saber qué te podemos aportar",
    // No és del briefing: descriu l'esfera del rellotge per a qui no la veu.
    dialLabel: "Esfera de un reloj con los 20 minutos de la reunión marcados",
    steps: [
      "Reserva una reunión de 20 minutos en nuestra agenda.",
      "Respondes a 2 o 3 preguntas: cuántos servicios o usuarios tienes y cuánto pagas, aproximadamente.",
      "Sales con un precio orientativo en la misma reunión.",
    ],
  },
  clients: {
    title: "Empresas que ya confían en nosotros",
  },
  closing: {
    title: "¿Hablamos 20 minutos?",
    text: "Te decimos, con datos, qué podemos mejorar en tus comunicaciones.",
  },
  servicePages,
  about: {
    meta: {
      title: "Quiénes somos | Gestgroup",
      description: "Especialistas en comunicaciones de empresa desde 2010. Más de 100 clientes. Gestcost, GestHelp y GestMentoring.",
    },
    title: "Especialistas en comunicaciones de empresa",
    paragraphs: [
      "Desde 2010 ayudamos a las empresas a pagar lo justo por sus comunicaciones y a que siempre funcionen.",
      "Nacimos como Gestcost y crecimos con nuestros clientes, de la pequeña empresa a la multinacional. Hoy somos Gestgroup: gestores de tranquilidad para tus comunicaciones.",
    ],
    how: {
      title: "Cómo trabajamos",
      items: [
        { title: "Transparencia.", text: "Datos claros y sin letra pequeña." },
        { title: "Un interlocutor.", text: "Alguien que conoce tu empresa." },
        { title: "Compromiso con el resultado.", text: "Si tu empresa gana, nosotros también." },
      ],
    },
    history: {
      title: "Trayectoria",
      items: [
        { when: "2010", text: "Nace Gestcost." },
        { when: "2012", text: "Empezamos a gestionar el soporte de comunicaciones." },
        { when: "2015", text: "Grandes clientes y proyectos internacionales." },
        { when: "2022", text: "Nace Gestgroup." },
        { when: "2026", text: "Nos centramos solo en comunicaciones." },
      ],
    },
    figures: {
      title: "Cifras",
      items: ["+25 años", "+100 clientes", "España, Andorra y Portugal"],
    },
  },
  contact: {
    meta: {
      title: "Contacto · Reserva 20 minutos | Gestgroup",
      description: "Reserva una reunión de 20 minutos o escríbenos. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      title: "Reserva 20 minutos con nosotros",
      text: "Elige el día y la hora. En 20 minutos sabrás qué te podemos aportar y con qué precio orientativo. Recibirás la confirmación por email con el enlace a la videollamada.",
      mobile: "Ver disponibilidad",
      // Només es veu mentre Gestgroup no ens passa la seva pàgina de Microsoft Bookings.
      frameTitle: "Calendario de reservas de Gestgroup",
      pending: "Aquí irá el calendario de Microsoft Bookings de Gestgroup. Mientras tanto, llámanos o escríbenos.",
      // La reserva amb el nostre disseny (BookingFlow). No és del briefing: és una simulació nostra (11-12-2026).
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
        dayText: "Hora de Madrid.",
        pickDay: "Elige un día para ver las horas libres.",
        prevWeek: "Semana anterior",
        nextWeek: "Semana siguiente",
        detailsTitle: "¿A quién esperamos?",
        detailsText: "Solo lo necesario para enviarte la invitación.",
        diagTitle: "Tus respuestas del diagnóstico van con la cita",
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
    // Títols de les dades de contacte: no són del briefing, només etiqueten el telèfon, el correu i l'adreça.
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
    tagline: "Especialistas en comunicaciones de empresa",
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
  // El que segueix NO és del briefing. La cita és de l'Albert a la seva web actual (quienes-somos.php),
  // retallada on passa a parlar d'IT i polida de puntuació; els noms i els retrats, del PDF corporatiu; el
  // segon cognom i els càrrecs, de LinkedIn i de l'entrevista: s'han de confirmar. Les preguntes del
  // diagnòstic les hem escrit nosaltres a partir dels serveis del briefing: Gestgroup les ha de validar.
  people: {
    founderAlt: "Albert Giró, fundador de Gestgroup",
    quote: "Cuando en el año 2010 empiezo con Gestcost como analista y gestor en las comunicaciones, ni mis más allegados creían en este proyecto; solo yo. Gracias a la constancia, a no renunciar a tus ideales y a escuchar mucho a mis clientes, hemos llegado con toda la humildad donde hoy estamos.",
    title: "Quién te atiende",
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
      title: "Diagnóstico de tus comunicaciones | Gestgroup",
      description: "Cinco preguntas para saber por dónde empezar a poner tus comunicaciones bajo control.",
    },
    teaser: {
      title: "¿Cómo están tus comunicaciones?",
      text: "Cinco preguntas y sabrás por dónde empezaríamos.",
      cta: "Haz el diagnóstico",
    },
    title: "Diagnóstico de tus comunicaciones",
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
      text: "Según tus respuestas, esto es lo que más te puede ayudar. Lo vemos contigo en 20 minutos.",
      fine: "Lo tienes bien encaminado. Aun así, en 20 minutos lo contrastamos contigo con datos.",
      send: "Enviar mis respuestas",
      again: "Repetir el diagnóstico",
      summary: "Mis respuestas al diagnóstico:",
    },
  },
};

export default es;
export type Dictionary = typeof es;
