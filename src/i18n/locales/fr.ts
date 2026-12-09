import type { Dictionary } from "./en";

export const fr: Dictionary = {
  meta: {
    title: "AURA++ — Ingénieurs informatiques expérimentés",
    description:
      "AURA++ réunit des ingénieurs informatiques expérimentés à Madagascar pour concevoir des systèmes web, mobiles et d'IA appliquée.",
  },

  nav: {
    hero: "Le Quai",
    vision: "Observatoire",
    universe: "Monde-Berceau",
    sanctuary: "Sanctuaire",
    projects: "La Forge",
    technology: "Le Codex",
    process: "Mission Control",
    team: "Équipe",
    timeline: "L'Avant-Poste",
    contact: "Le Signal",
    systemOnline: "Systèmes AURA++ en ligne",
    dayJourney: "☀ Traversée de jour — Madagascar",
    nightJourney: "☾ Traversée de nuit — Madagascar",
  },

  theme: {
    light: "Jour",
    dark: "Nuit",
    switchToLight: "Passer au jour",
    switchToDark: "Passer à la nuit",
  },

  language: {
    label: "Langue",
  },

  hero: {
    eyebrow: "Ingénierie informatique — Madagascar",
    guideIntro: "AURA-1 en ligne. Prêt à embarquer ?",
    titlePre: "Concevoir des systèmes",
    titleHighlight: "fiables",
    titlePost: "pour le monde réel",
    subtitle:
      "Une équipe d'ingénieurs informatiques expérimentés qui conçoit des solutions web, mobiles et d'IA appliquée.",
    ctaPrimary: "Découvrir notre approche",
    ctaSecondary: "Contacter AURA++",
    scroll: "Défiler",
  },

  vision: {
    index: "00",
    label: "L'OBSERVATOIRE",
    heading: "Nous construisons comme si la mission en dépendait.",
    body: "AURA++ réunit des ingénieurs expérimentés à Madagascar pour livrer des logiciels avec la rigueur d'une équipe d'ingénierie internationale — sans raccourcis, sans excuses, avec une exécution disciplinée.",
    pillars: [
      {
        title: "Discipline",
        body: "Chaque commit est relu. Chaque déploiement est surveillé. Les standards ne plient pas sous la pression d'une deadline.",
      },
      {
        title: "Curiosité",
        body: "Nous choisissons la technologie qui résout le problème, pas celle qui fait bien sur une slide.",
      },
      {
        title: "Impact",
        body: "Un code qui n'est jamais livré ne vaut rien. Nous nous mesurons à ce qui tourne réellement en production.",
      },
    ],
  },

  universe: {
    index: "01",
    label: "LE MONDE-BERCEAU",
    heading: "Des ingénieurs expérimentés. Des systèmes connectés.",
    body: "AURA++ conçoit, déploie et maintient des systèmes de production pour le web, le mobile et l'IA appliquée.",
    metrics: [
      { value: "EXPERT", label: "Ingénierie" },
      { value: "MG", label: "Basés à Madagascar" },
      { value: "WEB + IA", label: "Domaines produits" },
      { value: "FULLSTACK", label: "Conception & exploitation" },
    ],
  },

  sanctuary: {
    index: "02",
    label: "LE SANCTUAIRE",
    heading: "Un refuge où les idées ont le temps de respirer.",
    body: "Entre deux sprints, le collectif se retrouve ici — loin des dashboards, le temps qu'il faut pour qu'une idée improbable devienne un prototype qui tourne.",
    rituals: [
      {
        title: "Hack Friday",
        copy: "Un après-midi par semaine sans ticket, sans backlog — juste ce que quelqu'un mourait d'envie d'essayer.",
      },
      {
        title: "Revue Café",
        copy: "Une revue de code autour d'un café, où l'on partage le raisonnement derrière chaque décision technique.",
      },
      {
        title: "Semaine Hors-Stack",
        copy: "Une fois par trimestre, chacun construit quelque chose dans un langage ou un framework qu'il n'a jamais utilisé en production.",
      },
    ],
  },

  projects: {
    index: "03",
    label: "LA FORGE",
    heading: "Systèmes livrés par le collectif",
    items: [
      {
        id: "PRJ_001",
        name: "Nexus Grid",
        category: "Systèmes distribués",
        copy: "Couche d'orchestration temps réel qui route les charges de travail sur des nœuds de calcul communautaires.",
      },
      {
        id: "PRJ_002",
        name: "Sentinel AI",
        category: "Machine Learning appliqué",
        copy: "Pipeline de détection d'anomalies pour logs de production, avec seuils d'inférence auto-ajustés.",
      },
      {
        id: "PRJ_003",
        name: "Helix Studio",
        category: "Plateforme web",
        copy: "Environnement collaboratif d'ingénierie pour développer et maintenir des dépôts partagés.",
      },
      {
        id: "PRJ_004",
        name: "Vector Relay",
        category: "Outillage développeur",
        copy: "Passerelle d'embeddings offrant à chaque projet AURA++ une recherche sémantique instantanée dans sa documentation.",
      },
      {
        id: "PRJ_005",
        name: "Orbit CI",
        category: "Outillage développeur",
        copy: "Pipelines CI/CD zéro-config qui adaptent leurs étapes à la stack réellement utilisée par chaque dépôt.",
      },
      {
        id: "PRJ_006",
        name: "Lumen Docs",
        category: "IA appliquée",
        copy: "Assistant de documentation qui répond aux questions techniques en lisant directement la base de code.",
      },
    ],
  },

  technology: {
    index: "04",
    label: "LE CODEX",
    heading: "Le grimoire d'algorithmes du collectif.",
    body: "Pas de magie — juste des outils maîtrisés au point d'en avoir l'air.",
    stacks: [
      { title: "Frontend", items: ["React", "TypeScript", "Tailwind", "Three.js"] },
      { title: "Backend", items: ["Node", "Postgres", "Redis", "gRPC"] },
      { title: "DevOps", items: ["Docker", "GitHub Actions", "Cloudflare", "Terraform"] },
      { title: "IA appliquée", items: ["PyTorch", "OpenAI API", "Kafka", "Vector DBs"] },
    ],
  },

  process: {
    index: "05",
    label: "MISSION CONTROL",
    heading: "Livrer chaque semaine, relire chaque jour, ne jamais deviner.",
    body: "Pas d'héroïsme de dernière minute ni de nuit blanche avant une démo. Une méthode disciplinée, du cadrage du projet jusqu'au support en production.",
    steps: [
      {
        title: "Cadrage",
        copy: "Chaque mission démarre avec un brief clair et un calendrier réaliste — personne ne construit sur une cible mouvante.",
      },
      {
        title: "Construction",
        copy: "Les ingénieurs expérimentés collaborent entre spécialités et maintiennent chaque système au niveau production.",
      },
      {
        title: "Revue",
        copy: "La revue de code n'est pas négociable. Chaque merge passe sous un second regard avant d'être livré.",
      },
      {
        title: "Livraison",
        copy: "Déploiement continu, supervisé en temps réel, retour arrière en quelques secondes en cas de doute.",
      },
    ],
  },

  team: {
    index: "06",
    label: "ÉQUIPE – AURA",
    heading: "Ingénieurs informatiques expérimentés.",
    body: "Une équipe basée à Madagascar qui conçoit et maintient des logiciels fiables.",
    role: "Ingénieur en informatique expérimenté",
    profileLink: "Voir le profil",
  },

  timeline: {
    index: "07",
    label: "L'AVANT-POSTE",
    heading: "L'ingénierie logicielle en production.",
    milestones: [
      {
        date: "2024",
        title: "AURA++ prend forme",
        copy: "Une équipe basée à Madagascar se donne pour mission de créer des systèmes logiciels fiables et utiles.",
      },
      {
        date: "2025",
        title: "Premier déploiement en production",
        copy: "Nexus Grid entre en service, marquant une étape dans le développement des solutions AURA++.",
      },
      {
        date: "2025",
        title: "Des ingénieurs expérimentés rejoignent AURA++",
        copy: "Des spécialistes du logiciel et de l'infrastructure apportent leur expérience aux projets AURA++.",
      },
      {
        date: "2026",
        title: "Lancement d'AURA++ Labs",
        copy: "Un pôle dédié à l'IA appliquée et au mobile élargit les capacités d'ingénierie d'AURA++.",
      },
    ],
  },

  contact: {
    index: "08",
    label: "LE SIGNAL",
    heading: "Joindre le responsable AURA++",
    channelOpen: "Contact direct",
    emailLabel: "E-mail",
    emailAddress: "aura30072026@gmail.com",
    whatsappLabel: "Contact (WhatsApp)",
    whatsappNumber: "+261 38 64 234 49",
    note: "Joignez directement le responsable par e-mail ou WhatsApp.",
    footerNote: "© 2026 — Ingénieurs informatiques expérimentés | Madagascar",
  },
};
