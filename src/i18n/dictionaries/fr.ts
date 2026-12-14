// Traducció nostra al francès dels textos de la presentació que Gestgroup va passar el 14-12-2026 (que
// només els porta en castellà; vegeu es.ts i docs/presentacio-2026-12.md). Gestgroup l'ha de validar.

import type { ServiceId, ServicePage } from "../types";
import type { Dictionary } from "./es";

const servicePages: Record<ServiceId, ServicePage> = {
  gestcost: {
    meta: {
      title: "Gestcost · Optimisation des coûts informatiques | Gestgroup",
      description: "Nous analysons vos factures et optimisons les coûts du service informatique avec les méthodes Lean et Kaizen. 33 % d'économies en moyenne.",
    },
    name: "Gestcost",
    word: "Cost",
    tagline: "Optimisation des coûts informatiques",
    intro:
      "Gestcost, avec plus de 20 ans d'expérience dans le conseil en télécommunications, évolue vers Gestgroup pour offrir la possibilité d'analyser, de gérer et d'optimiser les coûts du domaine informatique. Aujourd'hui, Gestcost a évolué et dispose d'une grande capacité à analyser et à optimiser le reste des coûts du volet informatique.",
    cardLink: "Voir Gestcost",
    image: "/images/gestcost.webp",
    imageAlt: "Une personne consulte son téléphone au-dessus d'une table couverte de rapports",
    points: [
      {
        mark: "1",
        title: "Analyse",
        subtitle: "Des factures",
        text: "Nous analysons les factures de notre client et le conseillons vers la meilleure prise de décision, sans perte de service.",
      },
      {
        mark: "2",
        title: "Optimisation",
        subtitle: "Des coûts",
        text: "Optimisation des coûts de tout type de factures avec les méthodes Lean (optimisation) et Kaizen (amélioration continue).",
      },
      {
        mark: "%",
        title: "33 %",
        subtitle: "D'économies en moyenne",
        text: "Nous améliorons votre performance économique en temps et en argent. 33 % d'économies en moyenne sur l'ensemble du service.",
      },
    ],
    // Del PowerPoint original (diapositives 14, 15, 24 i 57). «Ce que nous analysons» és un títol nostre: la
    // diapositiva es diu «Price list» (resta de la plantilla) i no hi posem els mesos, que no s'entenen.
    blocks: [
      {
        kind: "steps",
        title: "Que pouvons-nous faire pour vous ?",
        figure: { value: 33, suffix: " %", label: "Économies en moyenne" },
        items: [
          { title: "Analyse", text: "Nous identifions les axes d'amélioration et proposons des recommandations stratégiques." },
          { title: "Économies", text: "Nous réduisons les coûts et améliorons la rentabilité avec des solutions adaptées." },
          { title: "Gestion", text: "Nous simplifions les opérations pour atteindre les objectifs de manière efficace." },
          { title: "Négociation de contrats", text: "Nous maximisons la valeur de vos contrats avec des experts en négociation." },
          { title: "Support aux utilisateurs", text: "Nous résolvons vos problèmes technologiques de façon rapide et efficace." },
        ],
      },
      {
        kind: "audit",
        title: "En quoi consiste l'analyse gratuite ?",
        heading: "Analyse gratuite d'étude d'optimisation des coûts",
        paragraphs: [
          "Chez Gestgroup, nous voulons nous engager à réaliser un audit des coûts entièrement gratuit.",
          "Nous analysons et optimisons les coûts du service informatique pour réduire les coûts et gagner en investissement.",
        ],
        facts: ["Le temps à y consacrer par le client sera d'environ 6 heures.", "Le délai de remise du rapport est de 1 mois."],
        phases: ["Collecte des données", "Analyse des informations", "Rédaction du rapport", "Interprétation des résultats", "Considérations éthiques"],
      },
      {
        kind: "cards",
        title: "Ce que nous analysons",
        items: [
          { title: "Communications", text: "Mobile, fixe et données." },
          { title: "Matériel informatique", text: "Achat d'équipements informatiques, d'éléments de réseau et d'autres éléments informatiques." },
          { title: "Logiciels", text: "Dépenses de développement de logiciels et d'analyse d'améliorations des logiciels." },
        ],
      },
      {
        kind: "cards",
        title: "Face à l'opérateur",
        items: [
          { title: "Agnostiques", text: "Nous sommes agnostiques et négocions toujours dans l'intérêt de notre client, et non de l'opérateur." },
          { title: "Sans commissions", text: "Notre valeur réside dans les économies et la gestion, toujours dans l'intérêt de notre client ; nous ne percevons de commission d'aucun opérateur." },
        ],
      },
    ],
  },
  gesthelp: {
    meta: {
      title: "GestHelp · Bien plus qu'un HelpDesk | Gestgroup",
      description: "Des techniciens de niveau 1 rapides et efficaces, sans engagement de durée et disponibles 24 heures sur 24 pour les incidents et les demandes de votre entreprise.",
    },
    name: "GestHelp",
    word: "Help",
    tagline: "Bien plus qu'un HelpDesk",
    intro:
      "Chez Gestgroup, nous voulons que vous disposiez de tous les outils possibles et que, pour tout incident survenant dans votre société, nous puissions vous conseiller et le résoudre le plus vite possible. Questions, incidents, maintenance, pour maintenir la santé de votre entreprise dans le meilleur état possible.",
    cardLink: "Voir GestHelp",
    image: "/images/gesthelp.webp",
    imageAlt: "Deux techniciens de support portant un casque répondent à des appels",
    points: [
      {
        mark: "S",
        title: "Techniciens",
        subtitle: "Avancés",
        text: "Des techniciens de niveau 1 rapides et efficaces. Prêts à aider les utilisateurs dans tout ce dont ils ont besoin.",
      },
      {
        mark: "O",
        title: "Économiques",
        subtitle: "Et sans engagement de durée",
        text: "Tout cela, nous voulons l'offrir au prix le plus compétitif possible, pour le bien de notre client.",
      },
      {
        mark: "S",
        title: "Disponibles",
        subtitle: "24 h sur 24",
        text: "Notre HelpDesk est à votre disposition chaque fois que vous en avez besoin, pour les incidents et les demandes.",
      },
    ],
    blocks: [{ kind: "support" }],
  },
  gestmanager: {
    meta: {
      title: "GestManager · Management de votre département IT | Gestgroup",
      description: "Nous gérons le département IT, optimisons son infrastructure et guidons la transformation numérique de votre entreprise.",
    },
    name: "GestManager",
    word: "Manager",
    tagline: "Management de votre département IT",
    intro:
      "Au fil de toutes ces années, nous avons acquis des connaissances en gérant des départements en interne et en externe, et nous voulons vous offrir toute notre expérience pour aider votre entreprise.",
    cardLink: "Voir GestManager",
    image: "/images/gestmanager.webp",
    imageAlt: "Un dirigeant téléphone devant son ordinateur portable",
    points: [
      {
        mark: "C",
        title: "Gestion",
        subtitle: "Du département IT",
        text: "Nous analysons et conseillons notre client vers la meilleure prise de décision, en pensant toujours à l'activité.",
      },
      {
        mark: "I",
        title: "Optimisation",
        subtitle: "De l'infrastructure",
        text: "Nous optimisons tous les processus internes avec des stratégies Lean appliquées à l'IT et créons de nouvelles stratégies.",
      },
      {
        mark: "O",
        title: "Transformation",
        subtitle: "De l'activité",
        text: "Nous vous guidons vers la transformation numérique de votre entreprise, bien plus moderne, rentable et compétitive.",
      },
    ],
    // Del PowerPoint original (diapositiva 8). El títol és nostre.
    blocks: [
      {
        kind: "cards",
        title: "Comment nous le faisons",
        items: [
          { title: "Management", text: "De votre département IT. Services, coûts et personnel." },
          { title: "Lean", text: "De votre infrastructure informatique. Optimisation des coûts et des processus." },
          { title: "Kaizen", text: "Suivi des coûts et amélioration continue." },
        ],
      },
    ],
  },
  gestworld: {
    meta: {
      title: "GestWorld · Internationaux, avec la même fiabilité | Gestgroup",
      description: "Gestion des factures dans chaque pays et support international en plusieurs langues, 24 heures sur 24, 365 jours par an.",
    },
    name: "GestWorld",
    word: "World",
    tagline: "Internationaux, avec la même fiabilité que toujours",
    intro:
      "Offrir hors de nos frontières la même qualité qu'en Espagne, c'est possible. C'est ce que nous voulons offrir et démontrer à nos clients, en leur montrant que leurs utilisateurs dans le monde entier seront pris en charge de la même manière et avec la même fiabilité que sur le territoire national. L'un des grands défis des entreprises.",
    cardLink: "Voir GestWorld",
    image: "/images/gestworld.webp",
    imageAlt: "Carte du monde dessinée avec des points lumineux",
    points: [
      {
        mark: "1",
        title: "Gestion",
        subtitle: "Mondiale",
        text: "Nous analyserons et gérerons vos factures de chaque pays, quel que soit l'opérateur présent dans chaque région.",
      },
      {
        mark: "2",
        title: "Uniques",
        subtitle: "Et sans engagement de durée",
        text: "Peu nous importe le lieu : ce qui compte pour nous, ce sont les personnes et vous accompagner d'une manière unique. Nous faisons partie de l'entreprise.",
      },
      {
        mark: "3",
        title: "Support",
        subtitle: "International",
        text: "Plusieurs langues, réponse en 30 min et disponibilité 24 heures sur 24, 365 jours par an. Un accompagnement personnalisé.",
      },
    ],
    // L'última diapositiva de la presentació. Les cinc paraules no es tradueixen: són el seu «gràcies» en cinc idiomes.
    blocks: [{ kind: "band", title: "Franchir les frontières ensemble", text: "Toujours avec vous", words: ["Gracias", "Thank you", "Obrigado", "Danke", "شكراً"] }],
  },
};

const fr: Dictionary = {
  meta: {
    title: "Gestgroup · Votre cabinet de conseil qui pense aux économies",
    description: "Nous optimisons les coûts et les ressources du service informatique : négociation, économies, reporting, projets et support 24 heures sur 24, 365 jours par an.",
  },
  skip: "Aller au contenu",
  nav: {
    label: "Navigation principale",
    about: "Qui sommes-nous",
    contact: "Contact",
    cta: "Parlez à un conseiller",
    language: "Langue",
    menu: "Menu",
    close: "Fermer le menu",
    themeLight: "Passer au thème clair",
    themeDark: "Passer au thème sombre",
  },
  hero: {
    // L'etiqueta és la que porten les seves diapositives a la vora; la frase, el principi de «Société».
    eyebrow: "Spécialistes de l'optimisation",
    title: "Votre cabinet de conseil qui pense aux économies",
    lead: "Entreprise spécialisée dans l'optimisation des coûts et des ressources des départements des technologies de l'information.",
    keywords: ["Négociation", "Économies", "Reporting", "Support"],
    secondary: "Découvrez nos services",
    photoAlt: "Profil d'un homme fondu avec la silhouette d'une ville",
  },
  help: {
    title: "Services",
    headingStart: "Que pouvons-nous faire pour",
    headingHighlight: "aider",
    headingEnd: "votre entreprise ?",
    text: "Gestgroup, entreprise spécialisée dans la réduction des coûts, est aujourd'hui conçue pour offrir des services d'optimisation en diminuant les dépenses, en optimisant les services et en améliorant les processus internes. Les services informatiques deviennent ainsi bien plus rentables et productifs.",
    items: [
      { title: "Négociation,", text: "de tous les coûts du service informatique." },
      { title: "Économies,", text: "sur vos factures du service informatique." },
      { title: "Reporting,", text: "suivi des coûts et amélioration continue." },
      { title: "Projets,", text: "pour choisir et exécuter la meilleure décision pour l'activité." },
      { title: "Support,", text: "avec des techniciens spécialisés, 24 heures sur 24 et 365 jours par an." },
    ],
  },
  lines: {
    title: "Nos lignes",
  },
  figures: {
    title: "Gestgroup en chiffres",
    items: [
      { value: 26, prefix: "", suffix: "", label: "Employés" },
      { value: 33, prefix: "", suffix: " %", label: "Économies en moyenne" },
      { value: 25, prefix: "", suffix: "", label: "Ans d'expérience" },
      { value: 100, prefix: "+", suffix: "", label: "Clients réguliers" },
    ],
    heading: "Présents pour vous aider",
    text: "Nous avons pour philosophie d'être constamment à l'écoute des besoins de notre client, en offrant à chacun transparence et traitement exclusif. Un ADN que nous voulons transmettre à nos employés et à ceux qui nous entourent. Gestgroup dispose d'une équipe de spécialistes forte de 25 ans d'expérience.",
  },
  support: {
    title: "Service de support",
    chart: [
      { value: "15 800", label: "utilisateurs" },
      { value: "6", label: "Opérateurs" },
      { value: "3", label: "OS" },
      { value: "30", label: "min" },
    ],
    chartLabel: "Graphique du service de support : 15 800 utilisateurs, 6 opérateurs, 3 systèmes d'exploitation et 30 minutes de résolution",
    items: [
      { title: "Utilisateurs", text: "Nous servons plus de 15 000 utilisateurs dans le monde entier." },
      { title: "Multipartenaires", text: "Habitués à travailler avec différents partenaires : Telefónica, Microsoft, Samsung, Holafly, SAP…" },
      { title: "Systèmes d'exploitation", text: "Nous assurons le support de différents OS comme Android, iOS et Windows." },
      { title: "Temps de résolution", text: "Temps de résolution moyen chez les clients : 30 minutes." },
    ],
  },
  // Gràfics amb DADES D'EXEMPLE (l'usuari els va demanar el 14-12-2026 per veure com quedarien). Cap xifra
  // d'aquí és de Gestgroup: s'han de canviar per les reals o treure la secció abans de publicar.
  charts: {
    title: "Résultats en chiffres",
    demo: "Données d'exemple",
    note: "Ces chiffres sont des exemples, pour voir le rendu des graphiques. Ils seront remplacés par les données réelles de Gestgroup.",
    donut: {
      title: "Répartition des coûts analysés",
      items: [
        { label: "Communications", value: 45 },
        { label: "Matériel informatique", value: 30 },
        { label: "Logiciels", value: 25 },
      ],
    },
    bars: {
      title: "Économie moyenne par an",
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
      title: "Clients actifs",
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
    title: "Quelques-uns de nos clients",
  },
  value: {
    title: "Valeur ajoutée",
    heading: "Toute notre expérience, entre vos mains",
    text: "Les bénéfices que vous obtenez avec Gestgroup dépassent largement l'investissement.",
    items: ["Management", "Optimisation", "Mentoring", "Help"],
    cta: "Contactez nos conseillers pour plus d'informations.",
    photoAlt: "Poignée de main sur un fond de graphiques et d'immeubles",
  },
  servicePages,
  about: {
    meta: {
      title: "Qui sommes-nous | Gestgroup",
      description: "Entreprise spécialisée dans l'optimisation des coûts et des ressources des départements des technologies de l'information. Plus de 25 ans d'expérience.",
    },
    title: "Qui sommes-nous",
    label: "Société",
    side: "Optimisation",
    photoAlt: "Vue aérienne d'un bâtiment avec une rampe en spirale",
    paragraphs: [
      "Gestgroup, entreprise spécialisée dans l'optimisation des coûts et des ressources des départements des technologies de l'information, naît de l'actuelle division Gestcost, spécialistes de l'optimisation et de la gestion des communications.",
      "Chez nos clients, nous avons constaté l'importance d'optimiser les coûts dans divers domaines des services informatiques. C'est pourquoi nous avons décidé d'élargir nos services afin d'améliorer les dépenses du département IT et l'automatisation de processus internes qui aident à améliorer l'efficacité de l'entreprise.",
      "Gestgroup fournit des services d'audit, de conseil, d'accompagnement, de support aux utilisateurs et de développement dans le secteur IT, principalement pour des entreprises et des multinationales, nationales et internationales.",
      "Avec plus de 25 ans d'expérience dans le secteur, notre société a pour mission d'améliorer l'efficacité de la productivité et de réduire les coûts, en augmentant de façon continue la valeur des départements des systèmes.",
    ],
    // Del PowerPoint original (diapositives 2 i 6).
    growing: {
      title: "Grandir ensemble",
      text: "Chez Gestgroup, nous aidons les entreprises à atteindre leur plein potentiel en matière de gestion et d'optimisation grâce à nos connaissances et à notre expérience de toutes ces années au service de nos clients.",
    },
    vision: {
      title: "Vision",
      text: "Nous nous efforçons d'être des leaders mondiaux de l'optimisation des coûts et des ressources IT, en proposant des solutions innovantes qui stimulent la compétitivité de nos clients. Nous cherchons à être le partenaire privilégié des entreprises et des multinationales qui souhaitent maximiser la valeur de leurs investissements technologiques et améliorer leur performance à long terme.",
    },
    mission: {
      title: "Mission",
      text: "Chez Gestgroup, nous nous consacrons à améliorer l'efficacité et à réduire les coûts dans les départements des technologies de l'information. Notre objectif est d'accroître la valeur des systèmes informatiques de nos clients grâce à des services spécialisés d'audit, de conseil et de développement, adaptés aux besoins spécifiques de chaque entreprise.",
    },
    history: {
      title: "Histoire de la société",
      items: [
        {
          when: "2000",
          label: "Naissance de Gestcost",
          text: "Fondée en 2000, Gestcost a été créée pour conseiller les entreprises et optimiser leurs coûts téléphoniques, obtenant ainsi nos premiers succès en gestion et en économies téléphoniques.",
        },
        {
          when: "2012",
          label: "Croissance",
          text: "Nous avons grandi tout en améliorant notre gestion et la qualité du service. Gestion, économies et support aux utilisateurs.",
        },
        {
          when: "2013",
          label: "Gestion de moyennes entreprises",
          text: "Peu à peu, notre portefeuille et nos services se sont développés grâce à nos connaissances et à la confiance de nos clients.",
        },
        {
          when: "2015",
          label: "Gestion de grandes entreprises",
          text: "Avec le temps arrivent de nouveaux défis, de nouvelles entreprises et de nouveaux projets, augmentant ainsi notre valeur et notre équipe.",
        },
        {
          when: "2020",
          label: "Covid",
          text: "Expansion de notre service d'assistance aux utilisateurs à l'échelle mondiale, au service de plus de 15 000 utilisateurs.",
        },
        {
          when: "2026",
          label: "Évolution",
          text: "Élargissement des services de gestion de l'ensemble du département IT, d'outsourcing et de mentorat. Nous offrons ainsi des services à valeur ajoutée à nos clients.",
        },
      ],
    },
    advisors: {
      label: "Besoin de plus d'informations ?",
      title: "Conseillers spécialisés",
      text: "Nous disposons de conseillers spécialisés qui vous conseilleront sur tout ce dont vous avez besoin, partout dans le monde.",
      note: "Toujours attentifs pour vous aider",
    },
  },
  contact: {
    meta: {
      title: "Contact | Gestgroup",
      description: "Parlez à nos conseillers spécialisés : réservez une réunion ou écrivez-nous. Gestgroup, Girona. 931 156 344.",
    },
    booking: {
      title: "Réservez une réunion avec nos conseillers",
      text: "Choisissez le jour et l'heure. Vous recevrez la confirmation par e-mail avec le lien de la visioconférence.",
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
      serviceHint: "vous pouvez en cocher plusieurs",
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
        email: "Vérifiez l'e-mail : il manque le @ ou le domaine.",
        phone: "Indiquez un téléphone : uniquement des chiffres, des espaces et le signe +.",
        lines: "Indiquez un nombre, sans lettres.",
        service: "Choisissez un service.",
        privacy: "Nous avons besoin que vous acceptiez la politique de confidentialité.",
        server: "L'envoi a échoué. Réessayez ou appelez-nous au 931 156 344.",
      },
    },
  },
  footer: {
    tagline: "Votre cabinet de conseil qui pense aux économies",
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
  // El que segueix NO és de la presentació (vegeu es.ts): els noms i els retrats són els de la seva
  // diapositiva de contacte; els càrrecs s'han de confirmar. Les preguntes del diagnòstic les hem escrit
  // nosaltres: Gestgroup les ha de validar.
  people: {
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
      title: "Diagnostic en cinq questions | Gestgroup",
      description: "Cinq questions pour savoir par où commencer à optimiser les coûts et le support de votre entreprise.",
    },
    teaser: {
      title: "Où votre entreprise peut-elle s'améliorer ?",
      text: "Cinq questions et vous saurez par où nous commencerions.",
      cta: "Faites le diagnostic",
    },
    title: "Diagnostic en cinq questions",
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
      text: "D'après vos réponses, voici ce qui peut le plus vous aider. Nous le voyons avec vous lors d'une réunion.",
      fine: "Vous êtes sur la bonne voie. Nous le vérifions tout de même avec vous, chiffres à l'appui, lors d'une réunion.",
      send: "Envoyer mes réponses",
      again: "Refaire le diagnostic",
      summary: "Mes réponses au diagnostic :",
    },
  },
};

export default fr;
