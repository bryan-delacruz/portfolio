import type { Localized } from "./i18n";
import type { TechName } from "./tech";

export const profile = {
  name: "Bryan De La Cruz Amar",
  /** Forma corta con la que también me buscan; va como alternateName en el JSON-LD. */
  shortName: "Bryan De La Cruz",
  givenName: "Bryan",
  familyName: "De La Cruz Amar",
  jobTitle: "AI Software Engineer",
  location: "Lima, Perú",
  /** Para el JSON-LD (schema.org PostalAddress). */
  address: { locality: "Lima", country: "PE" },
  email: "bryan.delacruza@gmail.com",
  linkedin: "https://www.linkedin.com/in/bryan-delacruza/",
  github: "https://github.com/bryan-delacruz",
  /** Temas que van en knowsAbout del JSON-LD: el foco con el que quiero que Google me asocie. */
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "GraphQL",
    "PostgreSQL",
    "Ecommerce",
    "VTEX IO",
    "FastStore",
    "Core Web Vitals",
    "Web accessibility",
    "Agentic engineering",
    "Spec-Driven Development",
    "AI Engineering",
    "Large language models",
    "Retrieval-augmented generation",
    "Multi-agent systems",
    "Model Context Protocol",
    "LangGraph",
    "Python",
  ],
  education: {
    degree: {
      es: "Bachiller en Ciencias con mención en Ingeniería Mecatrónica",
      en: "B.S. in Science, Mechatronics Engineering",
    } satisfies Localized,
    school: "Pontificia Universidad Católica del Perú",
    location: { es: "Lima, Perú", en: "Lima, Peru" } satisfies Localized,
    years: "2014 – 2019",
    ranking: {
      source: "https://puntoedu.pucp.edu.pe/orgullo-pucp/ranking-qs-mundial-2027-pucp-es-1-en-peru-y-10-latinoamerica/",
      stats: [
        { value: "#1", label: { es: "en Perú", en: "in Peru" } satisfies Localized },
        { value: "#10", label: { es: "en Latinoamérica", en: "in Latin America" } satisfies Localized },
        { value: "#357", label: { es: "mundial · top 24%", en: "worldwide · top 24%" } satisfies Localized },
      ],
    },
  },
  certifications: {
    es: "En curso: AI Engineering (Henry, hasta enero 2027) · Certificaciones: Claude Code 101, Agent Skills y Subagents (Anthropic) · Advanced React (Meta) · Next.js y SOLID (DevTalles) · Scrum Foundation (CertiProf)",
    en: "In progress: AI Engineering (Henry, through January 2027) · Certifications: Claude Code 101, Agent Skills and Subagents (Anthropic) · Advanced React (Meta) · Next.js and SOLID (DevTalles) · Scrum Foundation (CertiProf)",
  } satisfies Localized,
};

export type Job = {
  company: string;
  role: Localized;
  start: string;
  /** null = puesto actual */
  end: string | null;
  mode: Localized;
  summary?: Localized;
  highlights: Localized[];
  stack?: TechName[];
};

export const experience: Job[] = [
  {
    company: "Infracommerce Latam",
    role: { es: "Software Engineer", en: "Software Engineer" },
    start: "2023-05",
    end: null,
    mode: { es: "Remoto · Lima", en: "Remote · Lima" },
    summary: {
      es: "Full stack con foco en frontend, construyendo ecommerce para marcas globales en Brasil, Argentina, México, Chile, Colombia, Perú y Paraguay.",
      en: "Full stack with a frontend focus, building ecommerce for global brands in Brazil, Argentina, Mexico, Chile, Colombia, Peru and Paraguay.",
    },
    highlights: [
      {
        es: "Desarrollo storefronts en VTEX FastStore (Next.js, React, TypeScript, GraphQL) para Timex Brasil y Mondaine, del starter base al lanzamiento: overrides de componentes, secciones para el Headless CMS, design tokens y API extensions con resolvers GraphQL.",
        en: "Build VTEX FastStore storefronts (Next.js, React, TypeScript, GraphQL) for Timex Brazil and Mondaine, from starter to launch: component overrides, Headless CMS sections, design tokens and API extensions with GraphQL resolvers.",
      },
      {
        es: "Entregué features y mantenimiento en 27 storefronts B2C y B2B de más de 20 marcas: Reebok, ASICS, Carter's, Herman Miller, Victoria's Secret Beauty, Bath & Body Works, Coca-Cola y American Eagle.",
        en: "Shipped features and maintenance on 27 B2C and B2B storefronts for 20+ brands: Reebok, ASICS, Carter's, Herman Miller, Victoria's Secret Beauty, Bath & Body Works, Coca-Cola and American Eagle.",
      },
      {
        es: "Trabajo en el rediseño del checkout de Coca-Cola Na Sua Casa (Andina Brasil): checkout nativo de VTEX personalizado con JavaScript y SCSS, implementado desde Figma y liberado por versiones beta en un workspace de QA.",
        en: "Work on the checkout redesign for Coca-Cola Na Sua Casa (Andina Brazil): a customized native VTEX checkout in JavaScript and SCSS, built from Figma and released as beta versions to a QA workspace.",
      },
      {
        es: "Optimizo la PDP de Timex Brasil para Core Web Vitals: imagen LCP priorizada, lazy loading, imágenes responsivas, code splitting con next/dynamic y espacio reservado para evitar CLS.",
        en: "Optimize the Timex Brazil PDP for Core Web Vitals: prioritized LCP image, lazy loading, responsive images, code splitting with next/dynamic and reserved space to prevent CLS.",
      },
      {
        es: "Construí un servicio backend en Node.js sobre VTEX IO para consulta de inventario y formularios en Master Data, con validación de origen y autenticación por API key/token.",
        en: "Built a Node.js backend service on VTEX IO for inventory lookup and Master Data forms, with origin validation and API key/token authentication.",
      },
      {
        es: "Construí más de 30 custom apps en VTEX IO y FastStore en todo el stack: componentes React/TypeScript, apps del admin de VTEX, servicios Node.js, integraciones REST y GraphQL, Master Data y hooks nativos.",
        en: "Built 30+ custom apps on VTEX IO and FastStore across the stack: React/TypeScript components, VTEX Admin apps, Node.js services, REST and GraphQL integrations, Master Data and native hooks.",
      },
      {
        es: "Desarrollé Mondo Sound desde cero para Argentina, Chile y México, con la mayor parte de la responsabilidad técnica y una arquitectura adaptada a cada mercado.",
        en: "Built Mondo Sound from scratch for Argentina, Chile and Mexico, owning most of the technical work and adapting the architecture to each market.",
      },
      {
        es: "Por delegación del Tech Lead, integro y libero el release de cada sprint: code review, consolidación de ramas, resolución de conflictos y verificación en producción.",
        en: "Delegated by the Tech Lead, I integrate and ship each sprint release: code review, branch consolidation, conflict resolution and production verification.",
      },
      {
        es: "Desarrollo con agentic engineering: elijo el flujo según el alcance y el riesgo de cada ticket (cambio directo, Organic Driven Development o Spec-Driven Development) y orquesto agentes de IA de la especificación a los tests y el code review, con revisión humana. Reduzco el tiempo de desarrollo en al menos 50%.",
        en: "Work with agentic engineering: I pick the workflow by each ticket's scope and risk (direct change, Organic Driven Development or Spec-Driven Development) and orchestrate AI agents from spec to tests and code review, with human review. This cuts development time by at least 50%.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "GraphQL", "Node.js", "VTEX IO", "FastStore", "Playwright"],
  },
  {
    company: "Izipay",
    role: { es: "Analista Programador | Software Engineer", en: "Programmer Analyst | Software Engineer" },
    start: "2022-07",
    end: "2023-05",
    mode: { es: "Híbrido · Lima", en: "Hybrid · Lima" },
    summary: {
      es: "Desarrollo y soporte sobre la plataforma de procesamiento de pagos con tarjeta y el switch transaccional.",
      en: "Development and support on the card payment processing platform and transaction switch.",
    },
    highlights: [
      {
        es: "Construí una app interna en React para decodificar mensajes ISO 8583. El tiempo de investigación de incidencias bajó de 5 minutos a 1.",
        en: "Built an internal React app to decode ISO 8583 messages. Incident investigation time dropped from 5 minutes to 1.",
      },
      {
        es: "Desarrollé un dashboard de transacciones por hora, tipo de tarjeta y dispositivo POS, con visibilidad que TI no tenía.",
        en: "Built a transactions dashboard by hour, card type and POS device, giving IT visibility it did not have.",
      },
      {
        es: "Implementé los mandatos de Visa y Mastercard en el switch y resolví incidencias de producción con FIS, cruzando logs, campos ISO 8583 y SQL (DB2, SQL Server, Oracle).",
        en: "Implemented Visa and Mastercard mandates on the switch and resolved production incidents with FIS, correlating logs, ISO 8583 fields and SQL (DB2, SQL Server, Oracle).",
      },
    ],
    stack: ["React", "JavaScript", "SQL", "ISO 8583"],
  },
  {
    company: "Vacilandia Park",
    role: { es: "IT Systems Manager", en: "IT Systems Manager" },
    start: "2022-02",
    end: "2022-05",
    mode: { es: "Presencial · Lima", en: "On-site · Lima" },
    highlights: [
      {
        es: "Lideré la implementación del ERP Odoo (inventario, POS, facturación) y lo puse en producción sin incidencias.",
        en: "Led the Odoo ERP rollout (inventory, POS, invoicing) and took it to production with zero incidents.",
      },
    ],
  },
  {
    company: "Henry",
    role: { es: "Full Stack Teaching Assistant", en: "Full Stack Teaching Assistant" },
    start: "2021-12",
    end: "2022-02",
    mode: { es: "Remoto", en: "Remote" },
    highlights: [
      {
        es: "Guié a estudiantes en React y Redux con pair programming, code reviews y office hours.",
        en: "Mentored students in React and Redux through pair programming, code reviews and office hours.",
      },
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: { es: "Quality Assurance Analyst", en: "Quality Assurance Analyst" },
    start: "2020-02",
    end: "2021-10",
    mode: { es: "Remoto · Lima", en: "Remote · Lima" },
    highlights: [
      {
        es: "Pruebas funcionales y de regresión en cada release. Cumplí 9 SLAs y 5 KPIs y recibí un reconocimiento del Jefe de Calidad.",
        en: "Functional and regression testing on every release. Met 9 SLAs and 5 KPIs and was recognized by the QA Lead.",
      },
    ],
  },
];

export type Project = {
  name: string;
  tagline: Localized;
  description: Localized;
  stack: TechName[];
  /** Captura del demo en public/projects (1200×750, webp). */
  image: string;
  demo?: string;
  /** Sin repo = código privado */
  repo?: string;
  year: number;
};

export const featuredProjects: Project[] = [
  {
    name: "Nubbix Desk",
    image: "/projects/nubbix-desk.webp",
    tagline: { es: "Mesa de ayuda multi-agente con LLMs", en: "Multi-agent help desk with LLMs" },
    description: {
      es: "Un orquestador en LangGraph rutea cada consulta a agentes especialistas de HR, IT y Finance que responden con RAG y gestionan tickets en un servidor MCP propio, con aprobación humana y trazas en Langfuse. 100% de routing en 37 casos de evaluación, frente a 78% de un agente único. Proyecto del programa AI Engineering de Henry.",
      en: "A LangGraph orchestrator routes each request to HR, IT and Finance specialist agents that answer with RAG and manage tickets through a custom MCP server, with human approval and Langfuse tracing. 100% routing accuracy on 37 eval cases, versus 78% for a single agent. Built in Henry's AI Engineering program.",
    },
    stack: ["Python", "LangGraph", "MCP", "RAG", "Langfuse", "Pydantic"],
    repo: "https://github.com/bryan-delacruz/nubbix-desk",
    year: 2026,
  },
  {
    name: "Rent Platform",
    image: "/projects/rent-platform.webp",
    tagline: { es: "Gestión de alquileres para propietarios", en: "Rental management for landlords" },
    description: {
      es: "Contratos, cobros mensuales automáticos, pagos parciales, recibos PDF y recordatorios por WhatsApp, en español e inglés. Login con Clerk con datos aislados por propietario, 55 tests unitarios y 13 E2E con Playwright en CI. Demo con un clic.",
      en: "Leases, automatic monthly charges, partial payments, PDF receipts and WhatsApp reminders, in English and Spanish. Clerk sign-in with data isolated per landlord, 55 unit tests and 13 Playwright E2E tests in CI. One-click demo.",
    },
    stack: ["Next.js 16", "TypeScript", "Clerk", "Prisma", "Neon Postgres", "Zod", "Playwright", "Vitest"],
    demo: "https://rent-platform-bdlc.vercel.app",
    repo: "https://github.com/bryan-delacruz/rentea",
    year: 2026,
  },
  {
    name: "Bernie Wallet",
    image: "/projects/bernie-wallet.webp",
    tagline: { es: "Tus gastos se anotan solos", en: "Your expenses log themselves" },
    description: {
      es: "Lee los correos de tu banco con acceso de solo lectura a Gmail, reconoce cada consumo y lo organiza por categoría. Incluye un servidor MCP remoto para gestionar los gastos desde Claude, con OAuth y PKCE y escritura en dos pasos. Tokens cifrados con AES-256-GCM, Row Level Security en Postgres y demo con un clic.",
      en: "Reads your bank's emails through read-only Gmail access, recognizes each purchase and organizes it by category. Includes a remote MCP server to manage expenses from Claude, with OAuth and PKCE and two-step writes. AES-256-GCM encrypted tokens, Postgres Row Level Security and a one-click demo.",
    },
    stack: ["Next.js 16", "React 19", "Supabase", "Gmail API", "MCP", "Recharts"],
    demo: "https://bernie-wallet.vercel.app",
    year: 2026,
  },
  {
    name: "Casorio Club",
    image: "/projects/casorio-club.webp",
    tagline: {
      es: "Tu matrimonio civil en un solo lugar",
      en: "Your civil wedding in one place",
    },
    description: {
      es: "Organiza trámites, pendientes, compras y gastos del matrimonio civil junto a tu pareja. Tablero drag and drop accesible y multi-tenancy con Clerk Organizations. Demo con un clic.",
      en: "Plan the paperwork, to-dos, purchases and budget of a civil wedding with your partner. Accessible drag-and-drop board and multi-tenancy with Clerk Organizations. One-click demo.",
    },
    stack: ["Next.js 16", "Clerk", "Neon Postgres", "Drizzle ORM", "dnd-kit"],
    demo: "https://casorio-club.vercel.app",
    repo: "https://github.com/bryan-delacruz/casorio-club",
    year: 2026,
  },
];

export type MiniProject = {
  name: string;
  description: Localized;
  stack: TechName[];
  image: string;
  demo?: string;
  repo?: string;
};

export const moreProjects: MiniProject[] = [
  {
    name: "Nubbix Assist",
    image: "/projects/nubbix-assist.webp",
    description: {
      es: "Asistente RAG que responde con la documentación interna y cita sus fuentes: búsqueda híbrida (BM25 + vectorial), evals de retrieval y generación. Recall@4 de 96.8%.",
      en: "RAG assistant that answers from internal docs and cites its sources: hybrid search (BM25 + vector) and retrieval and generation evals. 96.8% Recall@4.",
    },
    stack: ["Python", "RAG", "Chroma"],
    repo: "https://github.com/bryan-delacruz/nubbix-assist",
  },
  {
    name: "Teslo Shop",
    image: "/projects/teslo-shop.webp",
    description: {
      es: "Ecommerce full stack (curso de DevTalles): catálogo con filtros, carrito, checkout con PayPal y panel de administración.",
      en: "Full stack ecommerce (DevTalles course): filtered catalog, cart, PayPal checkout and admin panel.",
    },
    stack: ["Next.js", "Prisma", "PostgreSQL", "PayPal"],
    demo: "https://teslo-shop-bdlc.vercel.app/",
    repo: "https://github.com/bryan-delacruz/next-teslo-shop",
  },
  {
    name: "Spotify Clone",
    image: "/projects/spotify-clone.webp",
    description: {
      es: "Streaming de música con reproductor propio, favoritos, subida de canciones y suscripción Premium con Stripe.",
      en: "Music streaming with a custom player, liked songs, uploads and a Stripe Premium subscription.",
    },
    stack: ["Next.js", "Supabase", "Stripe"],
    demo: "https://spotify-app-bdlc.vercel.app/",
    repo: "https://github.com/bryan-delacruz/next-spotify-app",
  },
];

export const skills: { group: Localized; items: TechName[] }[] = [
  {
    group: { es: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Radix UI", "Zustand", "Redux"],
  },
  {
    group: { es: "Backend y datos", en: "Backend & data" },
    items: ["Node.js", "Python", "FastAPI", "GraphQL", "REST", "PostgreSQL", "Prisma", "Drizzle", "Supabase", "SQL"],
  },
  {
    group: { es: "Ecommerce", en: "Ecommerce" },
    items: ["VTEX IO", "FastStore", "Headless CMS", "Master Data", "Stripe", "PayPal"],
  },
  {
    group: { es: "Calidad y flujo", en: "Quality & workflow" },
    items: ["Playwright", "Vitest", "Storybook", "Git", "CI/CD", "Vercel"],
  },
  {
    group: { es: "IA", en: "AI" },
    items: ["LangGraph", "RAG", "MCP", "Claude Code", "Skills", "Subagents", "Spec-Driven Development"],
  },
];
