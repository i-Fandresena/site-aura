/**
 * Canonical dictionary. Its shape (via `typeof en`) is the contract every
 * other locale must satisfy — add a key here first, then in every other
 * locale file, and TypeScript will flag anything left untranslated.
 */
export const en = {
  meta: {
    title: "AURA++ — Experienced Computer Engineers",
    description:
      "AURA++ is a team of experienced computer engineers in Madagascar building web, mobile, and applied AI systems.",
  },

  nav: {
    hero: "The Dock",
    vision: "Observatory",
    universe: "Home World",
    sanctuary: "Sanctuary",
    projects: "The Forge",
    technology: "The Codex",
    process: "Mission Control",
    team: "Team",
    timeline: "The Outpost",
    contact: "The Signal",
    systemOnline: "AURA++ Systems Online",
    dayJourney: "☀ Day crossing — Madagascar",
    nightJourney: "☾ Night crossing — Madagascar",
  },

  theme: {
    light: "Day",
    dark: "Night",
    switchToLight: "Switch to day",
    switchToDark: "Switch to night",
  },

  language: {
    label: "Language",
  },

  hero: {
    eyebrow: "Software Engineering — Madagascar",
    guideIntro: "AURA-1 online. Ready to embark?",
    titlePre: "Building",
    titleHighlight: "reliable systems",
    titlePost: "for the real world",
    subtitle:
      "An experienced team of computer engineers building web, mobile, and applied AI solutions.",
    ctaPrimary: "Explore our approach",
    ctaSecondary: "Contact AURA++",
    scroll: "Scroll",
  },

  vision: {
    index: "00",
    label: "THE OBSERVATORY",
    heading: "We build like the mission depends on it.",
    body: "AURA++ brings experienced engineers in Madagascar together to deliver software with the rigor of an international engineering team — no shortcuts, no excuses, just disciplined execution.",
    pillars: [
      {
        title: "Discipline",
        body: "Every commit is reviewed. Every deploy is monitored. Standards don't bend under deadline pressure.",
      },
      {
        title: "Curiosity",
        body: "We chase the technology that solves the problem, not the one that looks good on a slide.",
      },
      {
        title: "Impact",
        body: "Code that never ships is worth nothing. We measure ourselves by what's actually running in production.",
      },
    ],
  },

  universe: {
    index: "01",
    label: "THE HOME WORLD",
    heading: "Experienced engineers. Connected systems.",
    body: "AURA++ designs, ships, and maintains production systems across web, mobile, and applied AI.",
    metrics: [
      { value: "EXPERT", label: "Engineering" },
      { value: "MAD", label: "Based in Madagascar" },
      { value: "WEB + AI", label: "Product Domains" },
      { value: "FULLSTACK", label: "Build & Operations" },
    ],
  },

  sanctuary: {
    index: "02",
    label: "THE SANCTUARY",
    heading: "A refuge where ideas get room to breathe.",
    body: "Between sprints, the collective regroups here — away from the dashboards, long enough for an unlikely idea to become a working prototype.",
    rituals: [
      {
        title: "Hack Friday",
        copy: "One afternoon a week with no ticket, no backlog — just whatever someone's been dying to try.",
      },
      {
        title: "Coffee Review",
        copy: "Code reviews over coffee, with the reasoning behind each engineering decision shared openly.",
      },
      {
        title: "Off-Stack Week",
        copy: "Once a quarter, everyone builds something in a language or framework they've never shipped before.",
      },
    ],
  },

  projects: {
    index: "03",
    label: "THE FORGE",
    heading: "Systems shipped by the collective",
    items: [
      {
        id: "PRJ_001",
        name: "Nexus Grid",
        category: "Distributed Systems",
        copy: "Realtime orchestration layer routing workloads across community-owned compute nodes.",
      },
      {
        id: "PRJ_002",
        name: "Sentinel AI",
        category: "Applied Machine Learning",
        copy: "Anomaly detection pipeline for production logs with self-tuning inference thresholds.",
      },
      {
        id: "PRJ_003",
        name: "Helix Studio",
        category: "Web Platform",
        copy: "Collaborative engineering workspace for building and maintaining shared repositories.",
      },
      {
        id: "PRJ_004",
        name: "Vector Relay",
        category: "Developer Tooling",
        copy: "Embedding gateway giving every AURA++ project instant semantic search over its docs.",
      },
      {
        id: "PRJ_005",
        name: "Orbit CI",
        category: "Developer Tooling",
        copy: "Zero-config CI/CD pipelines that adapt their steps to whatever stack a repo actually uses.",
      },
      {
        id: "PRJ_006",
        name: "Lumen Docs",
        category: "Applied AI",
        copy: "Documentation assistant that answers engineering questions by reading the codebase itself.",
      },
    ],
  },

  technology: {
    index: "04",
    label: "THE CODEX",
    heading: "The collective's grimoire of algorithms.",
    body: "No magic — just tools mastered until they start looking like it.",
    stacks: [
      { title: "Frontend", items: ["React", "TypeScript", "Tailwind", "Three.js"] },
      { title: "Backend", items: ["Node", "Postgres", "Redis", "gRPC"] },
      { title: "DevOps", items: ["Docker", "GitHub Actions", "Cloudflare", "Terraform"] },
      { title: "Applied AI", items: ["PyTorch", "OpenAI API", "Kafka", "Vector DBs"] },
    ],
  },

  process: {
    index: "05",
    label: "MISSION CONTROL",
    heading: "Ship weekly, review daily, never guess.",
    body: "No hero engineering, no all-nighters before a demo. Just a disciplined rhythm from clear project scoping to production support.",
    steps: [
      {
        title: "Scope",
        copy: "Every mission starts with a clear brief and a realistic timeline — nobody builds against a moving target.",
      },
      {
        title: "Build",
        copy: "Experienced engineers collaborate across disciplines and keep every system production-grade.",
      },
      {
        title: "Review",
        copy: "Code review is non-negotiable. Every merge gets a second set of eyes before it ships.",
      },
      {
        title: "Ship",
        copy: "Continuous deployment, monitored in real time, rolled back in seconds if something looks wrong.",
      },
    ],
  },

  team: {
    index: "06",
    label: "AURA TEAM",
    heading: "Experienced computer engineers.",
    body: "A Madagascar-based team building and maintaining reliable software systems.",
    role: "Experienced Computer Engineer",
    profileLink: "View profile",
  },

  timeline: {
    index: "07",
    label: "THE OUTPOST",
    heading: "Software engineering in production.",
    milestones: [
      {
        date: "2024",
        title: "AURA++ takes shape",
        copy: "A Madagascar-based team sets out to build reliable, useful software systems.",
      },
      {
        date: "2025",
        title: "First production deployment",
        copy: "Nexus Grid goes live, marking a milestone in the development of AURA++ solutions.",
      },
      {
        date: "2025",
        title: "Experienced engineers join AURA++",
        copy: "Software and infrastructure specialists bring their experience to AURA++ projects.",
      },
      {
        date: "2026",
        title: "AURA++ Labs launches",
        copy: "A dedicated practice for applied AI and mobile expands AURA++'s engineering capabilities.",
      },
    ],
  },

  contact: {
    index: "08",
    label: "THE SIGNAL",
    heading: "Contact the AURA++ lead",
    channelOpen: "Direct contact",
    emailLabel: "E-mail",
    emailAddress: "aura30072026@gmail.com",
    whatsappLabel: "Contact (WhatsApp)",
    whatsappNumber: "+261 38 64 234 49",
    note: "Reach the team lead directly by e-mail or WhatsApp.",
    footerNote: "© 2026 — Experienced computer engineers | Madagascar",
  },
};

export type Dictionary = typeof en;
