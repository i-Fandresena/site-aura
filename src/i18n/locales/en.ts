/** English copy and the type contract used by every supported locale. */
export const en = {
  meta: {
    title: "AURA — Digital agency in Madagascar",
    description:
      "AURA helps businesses shape and launch digital products, websites, applications and custom tools with an experienced engineering team in Madagascar.",
  },
  nav: {
    hero: "Home",
    vision: "Principles",
    universe: "Capabilities",
    sanctuary: "How we work",
    timeline: "Milestones",
    technology: "Services",
    projects: "Solutions",
    process: "Our approach",
    team: "Team",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    systemOnline: "AURA online",
    dayJourney: "Day",
    nightJourney: "Night",
  },
  theme: {
    light: "Light",
    dark: "Dark",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
  },
  language: { label: "Language" },
  hero: {
    eyebrow: "Digital agency · Madagascar",
    titlePre: "Digital,",
    titleHighlight: "built around",
    titlePost: "your ambitions.",
    subtitle:
      "From strategy to launch, AURA helps businesses shape better digital experiences: websites, applications, digital identity, automation and ongoing technical support.",
    ctaPrimary: "Start a conversation",
    ctaSecondary: "Explore our services",
    guideIntro: "Experienced computer engineers, focused on useful outcomes.",
    floatingCardTitle: "Design & product",
    floatingCardBody: "From concept to launch",
    brandDescriptor: "Digital agency",
    experienceLabel: "Experience",
    capabilities: ["Strategy", "Design", "Development", "Support"],
    visualLabel: "Ideas into action",
    previewEyebrow: "Clear thinking. Thoughtful design.",
    previewCta: "Discover",
    previewCardTitle: "A digital experience",
    locationLabel: "Based in",
  },
  technology: {
    index: "01",
    label: "Services",
    heading: "Everything your next digital step needs.",
    body:
      "One experienced team to guide the work from the first brief through design, implementation and continued improvement.",
    services: [
      {
        title: "Websites & e-commerce",
        copy: "Distinctive, responsive websites and online stores designed to make your offer clear and easy to use.",
      },
      {
        title: "Web & mobile applications",
        copy: "Digital products and custom platforms built around the real workflows of your business and customers.",
      },
      {
        title: "UX, UI & digital identity",
        copy: "Useful user journeys and consistent visual systems that make every interaction feel considered.",
      },
      {
        title: "Automation & applied AI",
        copy: "Practical automation that reduces repetitive work and helps teams use their information more effectively.",
      },
      {
        title: "Cloud, maintenance & support",
        copy: "Deployment, monitoring, updates and technical support to keep digital services dependable over time.",
      },
      {
        title: "Digital strategy & visibility",
        copy: "A clear digital roadmap, search foundations and content direction shaped around your business goals.",
      },
    ],
  },
  projects: {
    index: "02",
    label: "What we can build",
    heading: "Digital solutions shaped around your business.",
    note:
      "A few examples of the formats we can create. Each project is scoped around your goals, users and available resources.",
    exampleLabel: "Example",
    items: [
      {
        id: "example_01",
        name: "Websites & commerce",
        category: "Web",
        copy: "A polished business website or online store that introduces your offer and helps customers take action.",
      },
      {
        id: "example_02",
        name: "Business applications",
        category: "Product",
        copy: "A web or mobile workspace that brings important processes, information and people together.",
      },
      {
        id: "example_03",
        name: "Automation & AI tools",
        category: "Automation",
        copy: "A focused digital tool that connects systems, handles routine tasks or makes knowledge easier to find.",
      },
    ],
  },
  process: {
    index: "03",
    label: "Our approach",
    heading: "A clear path from the first idea to launch.",
    body:
      "We make the decisions visible, keep you close to the work and build in steady steps so the result stays useful beyond launch day.",
    steps: [
      {
        title: "Understand",
        copy: "We clarify the challenge, users, priorities and constraints before proposing a direction.",
      },
      {
        title: "Shape",
        copy: "We turn the brief into a practical plan, clear interface and shared definition of success.",
      },
      {
        title: "Build",
        copy: "Experienced engineers develop the solution in focused stages and review the details as they go.",
      },
      {
        title: "Launch & support",
        copy: "We prepare the release, help you go live and stay available for improvements and support.",
      },
    ],
  },
  team: {
    index: "04",
    label: "Team · AURA",
    heading: "Experienced engineers, working alongside you.",
    body:
      "A Madagascar-based team of experienced computer engineers focused on thoughtful, reliable digital work.",
    role: "Experienced computer engineer",
    profileLink: "View portfolio",
  },
  contact: {
    index: "05",
    label: "Get in touch",
    heading: "Let’s talk about your next digital project.",
    channelOpen: "Direct contact",
    emailLabel: "E-mail",
    emailAddress: "aura30072026@gmail.com",
    whatsappLabel: "Contact (WhatsApp)",
    whatsappNumber: "+261 38 64 234 49",
    note: "Share what you have in mind and we’ll discuss a practical next step.",
    footerNote: "© 2026 · Digital services by AURA · Madagascar",
  },
  vision: {
    index: "06",
    label: "Principles",
    heading: "Digital work with a clear purpose.",
    body: "We focus on the people using the product and the goals it needs to serve.",
    pillars: [
      { title: "Clarity", body: "Understand the need before choosing a solution." },
      { title: "Craft", body: "Take care with the design and implementation." },
      { title: "Continuity", body: "Plan for what happens after launch." },
    ],
  },
  universe: {
    index: "07",
    label: "Capabilities",
    heading: "Connected thinking from idea to delivery.",
    body: "A team bringing strategy, design and engineering together.",
    metrics: [
      { value: "WEB", label: "Digital services" },
      { value: "MAD", label: "Madagascar" },
      { value: "UX", label: "User experience" },
      { value: "BUILD", label: "Product engineering" },
    ],
  },
  sanctuary: {
    index: "08",
    label: "How we work",
    heading: "Thoughtful collaboration at every step.",
    body: "We make space for discussion, review and practical improvement.",
    rituals: [] as Array<{ title: string; copy: string }>,
  },
  timeline: {
    index: "09",
    label: "Milestones",
    heading: "Our work, as it takes shape.",
    milestones: [] as Array<{ date: string; title: string; copy: string }>,
  },
};

export type Dictionary = typeof en;
