// Textos legals. La política de privacitat és CÒPIA LITERAL de la «Nota legal» de gestgroup.es
// (nota-legal.php, consultada el 23-10-2026). La de galetes i l'avís legal els redacta Nertel: la de la
// web vella descrivia galetes que aquest web no posa, i avís legal no en tenien. Els ha de revisar Gestgroup.
// Els enllaços van en format [text](url); `{lang}` es canvia per l'idioma de la pàgina.

import { site } from "./site";

export type LegalBlock =
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "table"; caption?: string; head: string[]; rows: string[][] };

const { legal } = site;

export const legalNotice: LegalBlock[] = [
  {
    kind: "p",
    text: "En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos identificativos del titular de este sitio web.",
  },
  {
    kind: "ul",
    items: [
      `Titular: ${legal.name}`,
      `NIF: ${legal.nif}`,
      `Domicilio social: ${legal.address}`,
      `Datos registrales: ${legal.registry}`,
      `Oficina: ${site.street}, ${site.postalCode} ${site.city}`,
      `Teléfono: ${site.phone}`,
      `Correo electrónico: [${site.email}](mailto:${site.email})`,
    ],
  },
  { kind: "h3", text: "Objeto" },
  {
    kind: "p",
    text: `Este sitio web informa de los servicios de consultoría, optimización de costes y recursos, y soporte IT de ${legal.name}. El acceso y el uso del sitio atribuyen la condición de usuario e implican la aceptación de este aviso legal.`,
  },
  { kind: "h3", text: "Propiedad intelectual e industrial" },
  {
    kind: "p",
    text: `Los contenidos de este sitio web (textos, imágenes, marcas y logotipos) son propiedad de ${legal.name} o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución o transformación sin autorización expresa. Los logotipos de clientes se muestran como referencia de proyectos realizados.`,
  },
  { kind: "h3", text: "Responsabilidad" },
  {
    kind: "p",
    text: `${legal.name} no se hace responsable de los daños derivados del uso de este sitio web ni de los contenidos de sitios de terceros enlazados desde él.`,
  },
  { kind: "h3", text: "Protección de datos y cookies" },
  {
    kind: "p",
    text: "El tratamiento de los datos personales se rige por la [Política de privacidad](/{lang}/privacidad) y el uso de cookies, por la [Política de cookies](/{lang}/cookies).",
  },
  { kind: "h3", text: "Legislación aplicable" },
  { kind: "p", text: "Este aviso legal se rige por la legislación española." },
];

const email = `[${legal.email}](mailto:${legal.email})`;

export const privacyPolicy: LegalBlock[] = [
  { kind: "h3", text: "LEGISLACIÓN." },
  {
    kind: "p",
    text: "En cumplimiento del Reglamento Europeo (UE)2016/679 (Reglamento general de protección de datos o 'RGPD'), relativo a la transparencia de la información, comunicación y modalidades de ejercicio de los derechos del interesado y del Artículo 13 relativo a la información que deberá facilitarse cuando los datos personales se obtengan del interesado.",
  },
  { kind: "h3", text: "RESPONSABLE DEL TRATAMIENTO." },
  { kind: "ul", items: [`Identidad: ${legal.name}`, `NIF: ${legal.nif}`, `Dirección: ${legal.address}`, `E-Mail: ${email}`] },
  { kind: "h3", text: "FINALIDAD DEL TRATAMIENTO." },
  {
    kind: "p",
    text: 'La finalidad del tratamiento es la de "Gestionar la relación con los potenciales clientes que contactan por medio del formulario de contacto".',
  },
  { kind: "h3", text: "LEGITIMIZACIÓN." },
  {
    kind: "p",
    text: "Le informamos de que la base legal para el tratamiento de sus datos es la de poder atender su solicitud de contacto. El interesado da su consentimiento al rellenar el formulario y enviar sus datos.",
  },
  { kind: "h3", text: "CONSERVACIÓN DE LOS DATOS." },
  { kind: "p", text: "Los datos proporcionados se conservarán durante los plazos legalmente establecidos." },
  { kind: "h3", text: "CESIONES DE DATOS." },
  { kind: "p", text: "Los datos no se cederán a terceros salvo en los casos en que exista una obligación legal." },
  { kind: "h3", text: "DERECHOS DEL INTERESADO." },
  {
    kind: "p",
    text: "Tendrá derecho a acceder a sus datos personales, así como a solicitar la rectificación de los datos inexactos o, en su caso, solicitar su supresión cuando, entre otros motivos, los datos ya no sean necesarios para los fines que fueron recogidos. Podrá solicitar la limitación u oposición del tratamiento de sus datos, en cuyo caso únicamente los conservaremos para cumplir con las obligaciones legalmente establecidas.",
  },
  { kind: "h3", text: "DERECHO A NO SER OBJETO DE DECISIONES INDIVIDUALES AUTOMATIZADAS, INCLUIDA LA ELABORACIÓN DE PERFILES." },
  {
    kind: "p",
    text: "No se realizan sobre el usuario decisiones individuales automatizadas ni se elaboran perfiles que produzcan efectos jurídicos o le afecten significativamente de modo similar.",
  },
  { kind: "h3", text: "DÓNDE EJERCER LOS DERECHOS." },
  {
    kind: "p",
    text: `Para el ejercicio de sus derechos debe enviar un correo electrónico a ${email} indicando por escrito su petición y adjuntando fotocopia de su DNI.`,
  },
  { kind: "h3", text: "MEDIDAS DE SEGURIDAD." },
  {
    kind: "p",
    text: `Teniendo en cuenta el estado de la técnica, los costes de aplicación, y la naturaleza, el alcance, el contexto y los fines del tratamiento, así como riesgos de probabilidad y gravedad variables para los derechos y libertades de las personas físicas, ${legal.name} aplica las medidas técnicas y organizativas apropiadas para garantizar un nivel de seguridad adecuado al riesgo.`,
  },
  { kind: "h3", text: "TRATAMIENTO BASADO EN EL CONSENTIMIENTO DEL AFECTADO." },
  { kind: "p", text: "A través de esta página web Gestgroup.es no se recoge ningún dato personal sin su consentimiento." },
  { kind: "h3", text: "DEBER DE CONFIDENCIALIDAD." },
  {
    kind: "p",
    text: `De conformidad con el artículo 5.1 f) del Reglamento (UE) 2016/679 ${legal.name} se compromete a tratar de forma absolutamente confidencial sus datos de carácter personal y a utilizarlos sólo para las finalidades indicadas.`,
  },
  { kind: "h3", text: "INEXACTITUD DE LOS DATOS OBTENIDOS DIRECTAMENTE DEL AFECTADO." },
  {
    kind: "p",
    text: "A los efectos previstos en el artículo 5.1 d) del Reglamento (UE) 2016/679, no serán imputables al responsable del tratamiento los datos personales que sean inexactos con respecto a los fines para los que se tratan, si usted no ha ejercitado su derecho de rectificación.",
  },
  { kind: "h3", text: "DERECHO A RECLAMAR." },
  {
    kind: "p",
    text: "En el caso de que no esté conforme con el tratamiento de sus datos podrá dirigir sus reclamaciones ante las Autoridades de protección de datos.",
  },
];

/**
 * Escrita per Nertel a partir del que fa el codi (22-12-2026): cap galeta pròpia, tres claus al
 * navegador i el vídeo de YouTube, que només es carrega en prémer-lo. La prova obliga a afegir-hi
 * qualsevol clau nova. Si s'incrusta el Bookings o una analítica, cal refer-la i mirar el consentiment.
 */
export const cookiePolicy: LegalBlock[] = [
  { kind: "p", text: "Esta web no utiliza cookies propias, ni técnicas, ni de análisis, ni de publicidad. Por eso no te mostramos ningún aviso de cookies." },
  { kind: "h3", text: "Qué es una cookie" },
  {
    kind: "p",
    text: "Una cookie es un pequeño archivo que una web guarda en tu dispositivo para reconocerlo o recordar información. Hay tecnologías parecidas, como el almacenamiento del navegador, que sirven para guardar datos sin enviarlos en cada visita.",
  },
  { kind: "h3", text: "Qué guardamos en tu navegador" },
  {
    kind: "p",
    text: "Usamos el almacenamiento del navegador solo para funciones que tú activas. Estos datos se quedan en tu dispositivo, salvo que nos envíes el formulario con tus respuestas, y no sirven para identificarte ni para seguir tu navegación.",
  },
  {
    kind: "table",
    head: ["Nombre", "Para qué sirve", "Cuándo se guarda", "Duración"],
    rows: [
      ["gg-theme", "Recordar si prefieres el tema claro o el oscuro", "Al pulsar el botón del tema", "Hasta que lo borres"],
      ["gg-diagnostico", "Llevar tus respuestas del diagnóstico al formulario de contacto", "Al elegir enviar tus respuestas o reservar", "Hasta que se abre el formulario o cierras la pestaña"],
      ["gg-diagnostico-cita", "Llevar los servicios recomendados y tus respuestas a la reserva", "Al elegir enviar tus respuestas o reservar", "Hasta que cierras la pestaña"],
    ],
  },
  { kind: "h3", text: "Vídeo de YouTube" },
  {
    kind: "p",
    text: "La entrevista de esta web está alojada en YouTube, un servicio de Google. No se carga nada de YouTube hasta que pulsas para verla. Al hacerlo, tu navegador se conecta con Google, que recibe datos como tu dirección IP y puede guardar o leer información en tu dispositivo. Usamos la versión de privacidad mejorada de YouTube (youtube-nocookie.com).",
  },
  { kind: "p", text: "Google explica cómo trata esos datos en su [Política de privacidad](https://policies.google.com/privacy?hl=es). Si no quieres esa conexión, no reproduzcas el vídeo: el resto de la web funciona igual." },
  { kind: "h3", text: "Enlaces a otras webs" },
  { kind: "p", text: "Los enlaces a otras webs, como LinkedIn o Google Maps, te llevan a sitios con sus propias políticas de cookies." },
  { kind: "h3", text: "Cómo borrar estos datos" },
  { kind: "p", text: "Puedes borrar o bloquear las cookies y los datos guardados desde la configuración de tu navegador:" },
  {
    kind: "ul",
    items: [
      "[Google Chrome](https://support.google.com/chrome/answer/95647?hl=es)",
      "[Mozilla Firefox](https://support.mozilla.org/es/kb/Borrar%20cookies)",
      "[Safari](https://support.apple.com/es-es/guide/safari/sfri11471/mac)",
      "[Microsoft Edge](https://support.microsoft.com/es-es/microsoft-edge)",
    ],
  },
  { kind: "h3", text: "Responsable y cambios" },
  { kind: "p", text: `El responsable de esta web es ${legal.name} Para cualquier duda, escribe a ${email}. Si la web empieza a usar cookies u otros servicios externos, actualizaremos esta página.` },
  { kind: "p", text: "Última actualización: 22 de diciembre de 2026." },
];

export const legalPages = {
  "aviso-legal": { key: "notice", blocks: legalNotice },
  privacidad: { key: "privacy", blocks: privacyPolicy },
  cookies: { key: "cookies", blocks: cookiePolicy },
} as const;

export type LegalSlug = keyof typeof legalPages;

/** Parteix un text amb enllaços [text](url) en trossos, per pintar-los sense `dangerouslySetInnerHTML`. */
export function parseLinks(text: string, lang: string): ({ text: string } | { text: string; href: string })[] {
  const parts: ({ text: string } | { text: string; href: string })[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1]!, href: match[2]!.replace("{lang}", lang) });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
