// Traducció nostra al francès dels textos del briefing v2.1 (que només els porta en castellà). Gestgroup
// l'ha de validar. Mateixes regles que el castellà i el català: res d'estalvi ni de gratuïtat, ni
// anglicismes, ni serveis d'IT general. Abans de «?» i «:» hi ha un espai no trencable (U+00A0), com vol el francès.

import type { ServiceId, ServicePage } from "../types";
import type { Dictionary } from "./es";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · Efficacité financière des communications | Gestgroup",
      description: "Négociation avec les opérateurs, gestion des factures et révision des tarifs pour que votre entreprise paie le juste prix pour sa connectivité.",
    },
    name: "Gestcost",
    tagline: "Efficacité financière des communications",
    cardText: "Payez le juste prix à vos opérateurs, durablement.",
    cardLink: "Voir Gestcost",
    image: "/images/servicio-gestor.webp",
    imageAlt: "Deux personnes examinent des données sur un ordinateur portable pendant une réunion",
    hero: {
      title: "Payez le juste prix pour votre connectivité",
      subtitle: "Nous négocions, vérifions et contrôlons ce que vous payez à vos opérateurs.",
    },
    sections: [
      {
        kind: "cards",
        title: "Services",
        items: [
          { title: "Négociation avec les opérateurs", text: "Nous obtenons les meilleures conditions à l'échéance de votre contrat." },
          { title: "Gestion des factures", text: "Nous vérifions vos factures chaque jour et chaque mois. Aucune erreur ne reste sans réclamation." },
          { title: "Efficacité financière", text: "En 2 ou 3 mois, nous analysons vos factures et repérons où améliorer vos tarifs." },
        ],
        note: ["Chaque service peut être souscrit séparément ou ensemble."],
      },
      {
        kind: "list",
        title: "Ce que vous obtenez",
        items: ["Une facture que vous comprenez et maîtrisez.", "Des contrats ajustés à votre usage réel.", "Un interlocuteur unique face à l'opérateur."],
      },
      { kind: "statement", title: "Honoraires liés aux résultats", text: "Si votre entreprise n'y gagne pas, nous non plus." },
    ],
    closing: "Combien payez-vous en trop ?",
  },
  gesthelp: {
    meta: {
      title: "GestHelp · Support des communications 24/7 | Gestgroup",
      description: "Support des lignes, des appareils et des opérateurs 24/7, avec une réponse en 20 minutes maximum.",
    },
    name: "GestHelp",
    tagline: "Support des communications 24/7",
    cardText: "Réponse en 20 minutes, tous les jours, à toute heure.",
    cardLink: "Voir GestHelp",
    image: "/images/servicio-soporte.webp",
    imageAlt: "Technicienne de support avec un casque, en train de répondre à un appel",
    hero: {
      title: "Vos communications, toujours opérationnelles",
      subtitle: "Support 24/7 avec une réponse en 20 minutes maximum.",
    },
    sections: [
      {
        kind: "cards",
        title: "Services",
        items: [
          {
            title: "Support 24/7",
            text: "Nous résolvons les incidents de vos lignes, de vos appareils et de votre connectivité, 365 jours par an. Réponse garantie en 20 minutes.",
          },
          { title: "Gestion avec l'opérateur", text: "Ouvertures, résiliations, modifications, terminaux et réclamations : nous parlons à l'opérateur pour vous." },
          { title: "De l'ordre dans votre support", text: "Si la gestion des incidents est un chaos, nous y mettons de l'ordre." },
        ],
        note: [],
      },
      {
        kind: "list",
        title: "Pourquoi GestHelp",
        items: [
          "Réponse en 20 minutes, par écrit.",
          "Sans recruter ni former de personnel.",
          "Adapté à votre nombre d'utilisateurs.",
          "Et, par conséquent, une facture plus efficace.",
        ],
      },
    ],
    closing: "Confiez le support à de bonnes mains",
  },
  gestmentoring: {
    meta: {
      title: "GestMentoring · Nous formons votre futur responsable informatique | Gestgroup",
      description: "Nous accompagnons votre technicien informatique jusqu'à ce qu'il puisse assumer la responsabilité informatique de votre entreprise.",
    },
    name: "GestMentoring",
    tagline: "Votre technicien, votre futur responsable informatique",
    cardText: "Nous préparons votre équipe interne à prendre les commandes.",
    cardLink: "Voir GestMentoring",
    image: "/images/servicio-innova.webp",
    imageAlt: "Équipe de travail réunie autour d'une table avec des ordinateurs portables",
    hero: {
      title: "Votre futur responsable informatique travaille déjà avec vous",
      subtitle: "Nous accompagnons votre technicien jusqu'à ce qu'il puisse assumer le rôle.",
    },
    sections: [
      {
        kind: "list",
        title: "Pour qui",
        items: ["Les entreprises qui ont un technicien informatique à potentiel.", "Les entreprises qui préfèrent former un talent interne plutôt que recruter à l'extérieur."],
      },
      {
        kind: "list",
        title: "Ce qu'il apporte",
        items: [
          "Votre technicien apprend à gérer fournisseurs, budgets et priorités.",
          "Il parle le langage de la direction.",
          "Votre entreprise gagne un responsable qui connaît déjà l'activité.",
        ],
      },
      { kind: "statement", title: "Fonctionnement", text: "Programme individuel, séances hebdomadaires, principalement en ligne." },
    ],
    closing: "Investissez dans celui qui connaît déjà votre activité",
  },
};

const fr: Dictionary = {
  meta: {
    title: "Gestgroup · Spécialistes des communications d'entreprise",
    description: "Nous négocions avec vos opérateurs, contrôlons vos factures et assurons un support 24/7 avec une réponse en 20 minutes. Réservez 20 minutes avec nous.",
  },
  skip: "Aller au contenu",
  nav: {
    label: "Navigation principale",
    about: "Qui sommes-nous",
    contact: "Contact",
    cta: "Réservez 20 minutes",
    language: "Langue",
    menu: "Menu",
    close: "Fermer le menu",
    themeLight: "Passer au thème clair",
    themeDark: "Passer au thème sombre",
  },
  hero: {
    titleStart: "Gestionnaires de",
    titleHighlight: "tranquillité",
    titleEnd: "pour vos communications",
    lead: "Nous négocions avec vos opérateurs, contrôlons vos factures et résolvons vos incidents. Vous vous consacrez à votre activité.",
    cta: "Réservez 20 minutes",
    secondary: "Découvrez nos services",
    photoAlt: "Deux personnes examinent sur la table un rapport avec des graphiques",
  },
  services: {
    title: "Trois façons de vous aider",
    note: "Souscrivez chaque service séparément ou la gamme complète.",
  },
  why: {
    title: "Spécialistes, pas généralistes",
    photoAlt: "Une professionnelle regarde par la baie vitrée d'un bureau",
    items: [
      { title: "Uniquement les communications.", text: "Nous préférons être les meilleurs dans un seul domaine." },
      { title: "De votre côté.", text: "Nous défendons vos intérêts face aux opérateurs." },
      { title: "Toujours disponibles.", text: "24/7, 365 jours par an, réponse en 20 minutes." },
      { title: "Sur mesure.", text: "Vous ne souscrivez que ce dont vous avez besoin." },
    ],
  },
  figures: {
    title: "Chiffres clés",
    items: [
      { value: 25, prefix: "+", suffix: "", label: "ans dans les communications d'entreprise" },
      { value: 100, prefix: "+", suffix: "", label: "clients" },
      { value: 33, prefix: "", suffix: " %", label: "réduction moyenne des dépenses de communications" },
      { value: 20, prefix: "", suffix: " min", label: "temps de réponse maximal, 24/7" },
    ],
  },
  start: {
    title: "20 minutes pour savoir ce que nous pouvons vous apporter",
    dialLabel: "Cadran d'une horloge où sont marquées les 20 minutes de la réunion",
    steps: [
      "Vous réservez une réunion de 20 minutes dans notre agenda.",
      "Vous répondez à 2 ou 3 questions : combien de services ou d'utilisateurs vous avez et combien vous payez, approximativement.",
      "Vous repartez avec un prix indicatif dès cette réunion.",
    ],
  },
  clients: {
    title: "Des entreprises qui nous font déjà confiance",
  },
  closing: {
    title: "On en parle 20 minutes ?",
    text: "Nous vous disons, chiffres à l'appui, ce que nous pouvons améliorer dans vos communications.",
  },
  servicePages,
  about: {
    meta: {
      title: "Qui sommes-nous | Gestgroup",
      description: "Spécialistes des communications d'entreprise depuis 2010. Plus de 100 clients. Gestcost, GestHelp et GestMentoring.",
    },
    title: "Spécialistes des communications d'entreprise",
    paragraphs: [
      "Depuis 2010, nous aidons les entreprises à payer le juste prix pour leurs communications et à ce qu'elles fonctionnent toujours.",
      "Nous sommes nés sous le nom de Gestcost et avons grandi avec nos clients, de la petite entreprise à la multinationale. Aujourd'hui, nous sommes Gestgroup : gestionnaires de tranquillité pour vos communications.",
    ],
    how: {
      title: "Notre façon de travailler",
      items: [
        { title: "Transparence.", text: "Des données claires, sans petites lignes." },
        { title: "Un interlocuteur.", text: "Quelqu'un qui connaît votre entreprise." },
        { title: "Engagement sur le résultat.", text: "Si votre entreprise y gagne, nous aussi." },
      ],
    },
    history: {
      title: "Parcours",
      items: [
        { when: "2010", text: "Naissance de Gestcost." },
        { when: "2012", text: "Nous commençons à gérer le support des communications." },
        { when: "2015", text: "Grands clients et projets internationaux." },
        { when: "2022", text: "Naissance de Gestgroup." },
        { when: "2026", text: "Nous nous concentrons uniquement sur les communications." },
      ],
    },
    figures: {
      title: "Chiffres",
      items: ["+25 ans", "+100 clients", "Espagne, Andorre et Portugal"],
    },
  },
  contact: {
    meta: {
      title: "Contact · Réservez 20 minutes | Gestgroup",
      description: "Réservez une réunion de 20 minutes ou écrivez-nous. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      title: "Réservez 20 minutes avec nous",
      text: "Choisissez le jour et l'heure. En 20 minutes, vous saurez ce que nous pouvons vous apporter et à quel prix indicatif. Vous recevrez la confirmation par e-mail avec le lien de la visioconférence.",
      mobile: "Voir les disponibilités",
      frameTitle: "Calendrier de réservation de Gestgroup",
      pending: "Le calendrier Microsoft Bookings de Gestgroup s'affichera ici. En attendant, appelez-nous ou écrivez-nous.",
      // Traducció de la simulació de la reserva (vegeu es.ts).
      flow: {
        demo: "Démonstration",
        demoNote: "Voici à quoi ressemblera la réservation une fois le calendrier de Gestgroup connecté. Pour l'instant, rien n'est réservé : pour fixer un rendez-vous dès maintenant, appelez-nous ou écrivez-nous.",
        steps: [
          "Sujet",
          "Jour et heure",
          "Vos coordonnées",
          "Confirmation",
        ],
        topicTitle: "De quoi voulez-vous parler ?",
        topicText: "Vous pouvez en choisir plusieurs. Nous arrivons ainsi à la réunion avec votre dossier préparé.",
        fromDiagnosis: "D'après votre diagnostic",
        dayTitle: "Choisissez le jour et l'heure",
        dayText: "Heure de Madrid.",
        pickDay: "Choisissez un jour pour voir les heures libres.",
        prevWeek: "Semaine précédente",
        nextWeek: "Semaine suivante",
        detailsTitle: "Qui attendons-nous ?",
        detailsText: "Seulement le nécessaire pour vous envoyer l'invitation.",
        diagTitle: "Vos réponses au diagnostic accompagnent le rendez-vous",
        back: "Précédent",
        next: "Continuer",
        submit: "Réserver",
        doneTitle: "Voici à quoi ressemblera votre réservation",
        nextTitle: "Et ensuite",
        nextSteps: [
          "Vous recevez l'invitation par e-mail, avec le lien de la visioconférence.",
          "Elle s'ajoute à votre agenda ; depuis ce même e-mail, vous pouvez la modifier ou l'annuler.",
          "La personne qui vous reçoit arrive en ayant déjà lu votre sujet et vos réponses.",
        ],
        again: "Réessayer",
        errors: {
          topic: "Choisissez un sujet.",
          slot: "Choisissez un jour et une heure.",
          details: "Vérifiez votre nom, votre entreprise et l'e-mail.",
        },
      },
    },
    formTitle: "Écrivez-nous",
    phoneTitle: "Téléphone",
    emailTitle: "E-mail",
    addressTitle: "Adresse",
    form: {
      name: "Nom",
      company: "Entreprise",
      role: "Fonction",
      email: "E-mail",
      phone: "Téléphone",
      lines: "Nombre approximatif de lignes ou d'utilisateurs",
      service: "Service qui vous intéresse",
      serviceChoose: "Choisissez une option",
      serviceUnknown: "Je ne sais pas encore",
      message: "Message",
      optional: "facultatif",
      privacy: "J'accepte la",
      privacyLink: "politique de confidentialité",
      submit: "Envoyer",
      sending: "Envoi en cours…",
      success: "Merci. Nous avons bien reçu votre demande et nous vous contacterons en moins de 24 heures ouvrables.",
      again: "Envoyer une autre demande",
      errors: {
        name: "Indiquez votre nom.",
        company: "Indiquez le nom de l'entreprise.",
        email: "Vérifiez l'e-mail : il manque le @ ou le domaine.",
        phone: "Indiquez un téléphone : uniquement des chiffres, des espaces et le signe +.",
        lines: "Indiquez un nombre, sans lettres.",
        service: "Choisissez un service.",
        privacy: "Nous avons besoin que vous acceptiez la politique de confidentialité.",
        server: "L'envoi a échoué. Réessayez ou appelez-nous au 931 156 344.",
      },
    },
  },
  footer: {
    tagline: "Spécialistes des communications d'entreprise",
    services: "Services",
    company: "Entreprise",
    contact: "Contact",
    legal: "Mentions légales",
    rights: "Tous droits réservés.",
    top: "Retour en haut",
    madeBy: "Site réalisé par",
  },
  legal: {
    notice: "Avis légal",
    privacy: "Politique de confidentialité",
    cookies: "Politique de cookies",
    note: "Informations légales de GESTGROUP IT SERVICES S.L.",
    updated: "Le texte est en espagnol, comme celui de la « Nota legal y política de cookies » de gestgroup.es.",
  },
  notFound: {
    title: "Cette page n'existe pas",
    text: "Le lien est peut-être ancien. Ce que vous cherchiez se trouve sûrement sur la page d'accueil.",
    back: "Aller à l'accueil",
  },
  // El que segueix NO és del briefing. La cita és de l'Albert a la seva web actual (quienes-somos.php),
  // retallada on passa a parlar d'IT i polida de puntuació; els noms i els retrats, del PDF corporatiu; el
  // segon cognom i els càrrecs, de LinkedIn i de l'entrevista: s'han de confirmar. Les preguntes del
  // diagnòstic les hem escrit nosaltres a partir dels serveis del briefing: Gestgroup les ha de validar.
  people: {
    founderAlt: "Albert Giró, fondateur de Gestgroup",
    quote: "Quand je commence en 2010 avec Gestcost comme analyste et gestionnaire des communications, même mes proches ne croyaient pas à ce projet ; moi seul. Grâce à la constance, au refus de renoncer à ses idéaux et à une grande écoute de mes clients, nous sommes arrivés en toute humilité là où nous sommes aujourd'hui.",
    title: "Qui vous répond",
    items: [
      { name: "Albert Giró", role: "Fondateur", alt: "Portrait d'Albert Giró" },
      { name: "Cristian Borrego", role: "Service client", alt: "Portrait de Cristian Borrego" },
    ],
  },
  interview: {
    title: "Gestgroup, raconté par son fondateur",
    text: "Albert Giró explique dans le podcast Gana & Sé Feliz comment est né Gestcost et pourquoi le service passe avant le prix. Entretien en espagnol.",
    play: "Voir l'entretien",
    note: "La vidéo se charge depuis YouTube au clic.",
    frameTitle: "Entretien avec Albert Giró dans le podcast Gana & Sé Feliz",
  },
  diag: {
    meta: {
      title: "Diagnostic de vos communications | Gestgroup",
      description: "Cinq questions pour savoir par où commencer à reprendre le contrôle de vos communications.",
    },
    teaser: {
      title: "Où en sont vos communications ?",
      text: "Cinq questions et vous saurez par où nous commencerions.",
      cta: "Faites le diagnostic",
    },
    title: "Diagnostic de vos communications",
    lead: "Cinq questions. À la fin, nous vous disons par où nous commencerions.",
    progress: "Question {n} sur {total}",
    back: "Précédente",
    questions: [
      {
        q: "Combien de lignes ou d'utilisateurs votre entreprise gère-t-elle ?",
        options: ["Moins de 10", "Entre 10 et 50", "Entre 50 et 200", "Plus de 200"],
      },
      {
        q: "Qui vérifie les factures de vos opérateurs ?",
        options: [
          "Personne ne les vérifie à fond",
          "L'administration, quand elle peut",
          "Une personne dédiée",
          "Un prestataire externe",
        ],
      },
      {
        q: "Quand le contrat avec votre opérateur arrive-t-il à échéance ?",
        options: ["Dans moins de six mois", "Entre six mois et un an", "Dans plus d'un an", "Je ne sais pas"],
      },
      {
        q: "En cas d'incident, en combien de temps vous répond-on ?",
        options: ["Quelques minutes", "Quelques heures", "Plusieurs jours", "Cela dépend de l'interlocuteur"],
      },
      {
        q: "Qui s'occupe de la technologie dans votre entreprise ?",
        options: ["Personne en particulier", "Un technicien interne", "Un responsable informatique", "Un prestataire externe"],
      },
    ],
    result: {
      title: "Voici par où nous commencerions",
      text: "D'après vos réponses, voici ce qui peut le plus vous aider. Nous le voyons avec vous en 20 minutes.",
      fine: "Vous êtes sur la bonne voie. Nous pouvons tout de même le vérifier avec vous, chiffres à l'appui, en 20 minutes.",
      send: "Envoyer mes réponses",
      again: "Refaire le diagnostic",
      summary: "Mes réponses au diagnostic :",
    },
  },
};

export default fr;
