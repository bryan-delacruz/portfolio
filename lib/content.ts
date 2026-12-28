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
        es: "Desarrollo features de storefronts en VTEX FastStore (Next.js, React, TypeScript, GraphQL) para Timex Brasil y Mondaine durante su construcción inicial: overrides de componentes, secciones para el Headless CMS, design tokens y API extensions con resolvers GraphQL.",
        en: "Build VTEX FastStore storefront features (Next.js, React, TypeScript, GraphQL) for Timex Brazil and Mondaine during their initial build: component overrides, Headless CMS sections, design tokens and API extensions with GraphQL resolvers.",
      },
      {
        es: "Entregué features y mantenimiento en 27 storefronts B2C y B2B de al menos 20 marcas: Reebok, ASICS, Carter's, Herman Miller, Victoria's Secret Beauty, Bath & Body Works, Coca-Cola y American Eagle.",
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
        es: "Construí o extendí más de 30 custom apps en VTEX IO y FastStore en todo el stack: componentes React/TypeScript, apps del admin de VTEX, servicios Node.js, integraciones REST y GraphQL, Master Data y hooks nativos.",
        en: "Built or extended 30+ custom apps on VTEX IO and FastStore across the stack: React/TypeScript components, VTEX Admin apps, Node.js services, REST and GraphQL integrations, Master Data and native hooks.",
      },
      {
        es: "Construí la personalización del checkout, el header y el footer de Mondo Sound (Argentina, Chile y México) como parte del equipo, codesarrollé su página de producto y creé una app full stack de etiquetas de producto (panel de administración y backend en Node.js).",
        en: "Built the checkout customization, header, and footer for Mondo Sound (Argentina, Chile, and Mexico) as part of the team, co-developed its product page, and created a full-stack product tags app (admin panel and Node.js backend).",
      },
      {
        es: "Desarrollé features y fixes en Coppel Argentina (storefront React casi 100% custom) y escribí sus pruebas E2E de PLP con Playwright en desktop y mobile.",
        en: "Shipped features and fixes on Coppel Argentina (nearly 100% custom React storefront) and authored Playwright E2E regression tests for PLP flows across desktop and mobile.",
      },
      {
        es: "Por delegación del Tech Lead, integro y libero el release de cada sprint: code review, consolidación de ramas, resolución de conflictos y verificación en producción.",
        en: "Delegated by the Tech Lead, I integrate and ship each sprint release: code review, branch consolidation, conflict resolution and production verification.",
      },
      {
        es: "Desarrollo con agentic engineering: adapto el flujo de trabajo al alcance y el riesgo de cada ticket y orquesto agentes de IA de la especificación a los tests y el code review, con revisión humana. Reduzco el tiempo de desarrollo cerca de 50% en tareas grandes.",
        en: "Work with agentic engineering: I adapt the workflow to each ticket's scope and risk and orchestrate AI agents from spec to tests and code review, with human review. This cuts development time by about 50% on larger tasks.",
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
        es: "Construí una app interna en React para decodificar mensajes ISO 8583. Mi tiempo de decodificación por incidencia bajó de unos 5 minutos a 1.",
        en: "Built an internal React app to decode ISO 8583 messages. My message-decoding time per incident dropped from about 5 minutes to 1.",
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

export type ProjectCaseStudy = {
  problem: Localized;
  architecture: Localized[];
  metrics: { value: string; label: Localized }[];
  tradeoffs: Localized[];
};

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
  caseStudy: ProjectCaseStudy;
};

export const featuredProjects: Project[] = [
  {
    name: "Bernie Wallet",
    image: "/projects/bernie-wallet.webp",
    tagline: { es: "Tus gastos se anotan solos", en: "Your expenses log themselves" },
    description: {
      es: "Lee los correos de tu banco con acceso de solo lectura a Gmail, reconoce cada consumo y lo organiza por categoría. Incluye un servidor MCP remoto de 50 herramientas para gestionar los gastos desde Claude, con OAuth y PKCE y escritura en dos pasos. Tokens cifrados con AES-256-GCM, Row Level Security en Postgres y demo con un clic.",
      en: "Reads your bank's emails through read-only Gmail access, recognizes each purchase and organizes it by category. Includes a 50-tool remote MCP server to manage expenses from Claude, with OAuth and PKCE and two-step writes. AES-256-GCM encrypted tokens, Postgres Row Level Security and a one-click demo.",
    },
    stack: ["Next.js 16", "React 19", "Supabase", "Gmail API", "MCP", "Recharts"],
    demo: "https://bernie-wallet.vercel.app",
    year: 2026,
    caseStudy: {
      problem: {
        es: "Registrar cada gasto manualmente hace que la mayoría abandone las apps de finanzas personales, pero compartir credenciales bancarias con agregadores genera fricción y riesgo de seguridad.",
        en: "Manual expense entry causes most users to abandon finance apps, while sharing banking passwords with third-party aggregators introduces major security risk.",
      },
      architecture: [
        {
          es: "Parser programático por plantillas (BCP, Yape, Interbank) sin costo de LLM, sincronización incremental por cursor con backoff exponencial y circuit breaker ante caídas de Gmail API.",
          en: "Deterministic template parser (BCP, Yape, Interbank) with zero LLM cost, cursor-based incremental sync, exponential backoff, and a circuit breaker for Gmail API outages.",
        },
        {
          es: "Servidor MCP remoto de 50 herramientas respaldado por funciones Postgres security definer con tokens personales hasheados y escrituras en dos pasos (preview + confirmación forzada en servidor).",
          en: "50-tool remote MCP server backed by security definer Postgres functions, hashed personal tokens, and server-enforced two-step preview/confirm writes.",
        },
        {
          es: "Defensa en profundidad: OAuth 2.1 propio + OpenAPI 3.1, refresh tokens cifrados con AES-256-GCM, Row Level Security en cada tabla y respaldos nocturnos cifrados con AES-256-CBC.",
          en: "Defense in depth: built-in OAuth 2.1 provider + OpenAPI 3.1, AES-256-GCM encrypted refresh tokens, Row Level Security on every table, and AES-256-CBC encrypted nightly backups.",
        },
      ],
      metrics: [
        { value: "99", label: { es: "tests de RLS y aislamiento (PGlite)", en: "RLS & isolation tests (PGlite)" } },
        { value: "50", label: { es: "herramientas MCP remotas", en: "remote MCP tools" } },
        { value: "$0", label: { es: "costo de parsing por correo", en: "per-email parsing cost" } },
      ],
      tradeoffs: [
        {
          es: "El código permanece privado al ser un producto personal activo con integraciones bancarias reales; la demo anónima aislada por RLS permite probar toda la experiencia en vivo.",
          en: "The source stays private as an active personal product with real bank parsers; an RLS-isolated anonymous demo lets visitors inspect the full product live.",
        },
        {
          es: "Elegir parsing determinístico sobre LLMs da costo cero y latencia predecible, a cambio de mantener plantillas explícitas por banco.",
          en: "Choosing deterministic regex parsing over LLMs yields zero marginal cost and predictable latency in exchange for maintaining bank-specific templates.",
        },
      ],
    },
  },
  {
    name: "Nubbix Desk",
    image: "/projects/nubbix-desk.webp",
    tagline: { es: "Mesa de ayuda multi-agente con LLMs", en: "Multi-agent help desk with LLMs" },
    description: {
      es: "Un orquestador en LangGraph rutea cada consulta a agentes especialistas de HR, IT y Finance que responden con RAG y gestionan tickets en un servidor MCP propio, con aprobación humana y trazas en Langfuse. 100% de routing en 111 corridas de evaluación (37 casos × 3), frente a 85.6% de un agente único, y 128 tests offline.",
      en: "A LangGraph orchestrator routes each request to HR, IT and Finance specialist agents that answer with RAG and manage tickets through a custom MCP server, with human approval and Langfuse tracing. 100% routing accuracy across 111 eval runs (37 cases × 3), versus 85.6% for a single agent, and 128 offline tests.",
    },
    stack: ["Python", "LangGraph", "MCP", "RAG", "Langfuse", "Pydantic"],
    repo: "https://github.com/bryan-delacruz/nubbix-desk",
    year: 2026,
    caseStudy: {
      problem: {
        es: "Un agente único con acceso a todas las políticas y herramientas confundía dominios (por ejemplo, buscaba sueldos en HR en vez de Finance) y ejecutaba acciones sensibles sin confirmación humana.",
        en: "A single agent with access to all company docs and tools misrouted domains (e.g. searching HR instead of Finance for payroll) and executed ticket writes without human approval.",
      },
      architecture: [
        {
          es: "Orquestador LangGraph con salida estructurada (Pydantic) y fan-out paralelo mediante Send para consultas que cruzan dominios, unido de forma determinística en merge.",
          en: "LangGraph orchestrator with Pydantic structured routing and parallel Send fan-out for cross-domain requests, joined deterministically in a merge node.",
        },
        {
          es: "Servidor MCP propio (mcp 2.x) lanzado como subproceso stdio aislado sin API keys, con SQL parametrizado, control de ownership sin fuga de existencia e identidad inyectada por código.",
          en: "Custom MCP server (mcp 2.x) launched as an isolated stdio subprocess without API keys, featuring parameterized SQL, zero-leak ownership checks, and code-enforced user identity.",
        },
        {
          es: "Aprobación human-in-the-loop fail-closed con interrupt() antes de cualquier creación de ticket, reglas de corte (pasos, USD, tiempo, loops) y trazas anonimizadas en Langfuse.",
          en: "Fail-closed human-in-the-loop approval via interrupt() before any ticket creation, hard stopping rules (steps, USD budget, timeout, repeated calls), and PII-masked Langfuse traces.",
        },
      ],
      metrics: [
        { value: "100%", label: { es: "routing (111 corridas; 99.1% de éxito)", en: "routing (111 runs; 99.1% success)" } },
        { value: "128", label: { es: "tests offline en CI (85% cov)", en: "offline CI tests (85% cov)" } },
        { value: "$0.00030", label: { es: "costo promedio por consulta", en: "avg. cost per query" } },
      ],
      tradeoffs: [
        {
          es: "El grafo cuesta ~1.8x más que un agente único ($0.00030 vs. $0.00016), pero sube +17 puntos de éxito y garantiza trazabilidad y aprobación auditable.",
          en: "The graph costs ~1.8x more than a single agent ($0.00030 vs. $0.00016), in exchange for +17 percentage points in end-to-end success and auditable approval boundaries.",
        },
        {
          es: "Usa InMemorySaver para sesiones CLI/eval; en producción con aprobaciones largas se reemplazaría por un checkpointer persistente en Postgres.",
          en: "Uses InMemorySaver for CLI and eval sessions; multi-hour production HITL approvals would swap in a persistent Postgres checkpointer.",
        },
      ],
    },
  },
  {
    name: "Rentea",
    image: "/projects/rentea.webp",
    tagline: { es: "Gestión de alquileres para propietarios", en: "Rental management for landlords" },
    description: {
      es: "Contratos, cobros mensuales automáticos, pagos parciales, recibos PDF y recordatorios por WhatsApp, en español e inglés. Login con Clerk con datos aislados por propietario, 65 tests unitarios y 13 E2E con Playwright en CI. Demo con un clic.",
      en: "Leases, automatic monthly charges, partial payments, PDF receipts and WhatsApp reminders, in English and Spanish. Clerk sign-in with data isolated per landlord, 65 unit tests and 13 Playwright E2E tests in CI. One-click demo.",
    },
    stack: ["Next.js 16", "TypeScript", "Clerk", "Prisma", "Neon Postgres", "Zod", "Playwright", "Vitest"],
    demo: "https://rentea-saas.vercel.app",
    repo: "https://github.com/bryan-delacruz/rentea",
    year: 2026,
    caseStudy: {
      problem: {
        es: "Los propietarios que administran cuartos y locales en soles y dólares llevan cobros, pagos parciales y vencimientos en hojas de cálculo propensas a errores y cobros duplicados.",
        en: "Landlords managing rooms and commercial units in PEN and USD track monthly charges, partial payments, and overdue balances in error-prone spreadsheets.",
      },
      architecture: [
        {
          es: "Clean Architecture en capas: dominio puro de facturación en céntimos enteros (sin Next.js ni Prisma), casos de uso sobre puertos y adaptadores de Prisma, Clerk, PDF y WhatsApp.",
          en: "Layered Clean Architecture: pure billing domain using integer cents (zero Next.js or Prisma coupling), port-based use cases, and Prisma, Clerk, PDF, and WhatsApp adapters.",
        },
        {
          es: "Crons diarios protegidos con CRON_SECRET para generación idempotente de cobros mensuales y reset de la demo, más aislamiento estricto por propietario en cada query y mutación.",
          en: "Daily crons protected by CRON_SECRET for idempotent monthly charge generation and demo resets, plus strict per-landlord tenant scoping on every query and mutation.",
        },
        {
          es: "UI bilingüe (ES/EN) con Atomic Design y Storybook, validación con Zod en cada Server Action y suite E2E con Playwright contra base de datos aislada en GitHub Actions.",
          en: "Bilingual (ES/EN) UI built with Atomic Design and Storybook, Zod validation on every Server Action, and Playwright E2E tests against an isolated test DB in GitHub Actions.",
        },
      ],
      metrics: [
        { value: "65 + 13", label: { es: "tests unitarios y E2E en CI", en: "unit & E2E tests in CI" } },
        { value: "PEN / USD", label: { es: "contabilidad en céntimos enteros", en: "integer-cents accounting" } },
        { value: "1 clic", label: { es: "demo con reset diario", en: "one-click daily-reset demo" } },
      ],
      tradeoffs: [
        {
          es: "Usar Decimal(12,2) en Postgres y céntimos enteros en dominio evita errores de redondeo de punto flotante a cambio de mapeo explícito en la capa de infraestructura.",
          en: "Storing Decimal(12,2) in Postgres and computing in integer cents prevents floating-point drift at the cost of explicit adapter mapping.",
        },
      ],
    },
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
    caseStudy: {
      problem: {
        es: "Planificar un matrimonio civil implica trámites con plazos dependientes, compras y pagos compartidos entre dos personas que suelen dispersarse entre chats, notas y Excel.",
        en: "Planning a civil wedding combines deadline-sensitive paperwork, tasks, and shared expenses between partners that typically scatter across chats, notes, and spreadsheets.",
      },
      architecture: [
        {
          es: "Multi-tenancy basado en Clerk Organizations: cada boda es una organización con permisos en Clerk y aislamiento por índice compuesto sobre boda_id en Neon Postgres con Drizzle ORM.",
          en: "Multi-tenancy powered by Clerk Organizations: each wedding is an isolated org backed by composite boda_id indexes in Neon Postgres via Drizzle ORM.",
        },
        {
          es: "Modelo unificado de acciones (tiempo, costo o ambos en numeric(12,2)) con proyección de retrasos por cadena de dependencias y detección segura de ciclos.",
          en: "Unified action model (time, cost, or both in numeric(12,2)) with dependency-chain delay projection and cycle-safe timeline calculation.",
        },
        {
          es: "Tablero drag-and-drop accesible con dnd-kit (con flujo completo por teclado y táctil) y demo de un clic que regenera datos relativos a la fecha actual sin crons externos.",
          en: "Accessible dnd-kit drag-and-drop board (with full keyboard/touch fallback) and a self-healing one-click demo that refreshes relative dates without external cron jobs.",
        },
      ],
      metrics: [
        { value: "227", label: { es: "tests unitarios en CI", en: "unit tests in CI" } },
        { value: "100%", label: { es: "aislamiento por Clerk Org", en: "Clerk Org tenant isolation" } },
        { value: "0 crons", label: { es: "demo auto-regenerable", en: "self-resetting live demo" } },
      ],
      tradeoffs: [
        {
          es: "Regenerar la demo bajo demanda al entrar (si tiene más de 12 h) elimina secretos y crons adicionales, aceptando ~1 s extra solo en la primera visita del día.",
          en: "Regenerating demo data on entry when older than 12 hours eliminates cron secrets and scheduling infrastructure, trading ~1s latency only on the first visit of the day.",
        },
      ],
    },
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
      es: "Asistente RAG que responde con la documentación interna y cita sus fuentes: búsqueda híbrida (BM25 + vectorial), evals de retrieval y generación. Recall@4 de 96.8% y groundedness de 98.9%.",
      en: "RAG assistant that answers from internal docs and cites its sources: hybrid search (BM25 + vector) and retrieval and generation evals. 96.8% Recall@4 and 98.9% groundedness.",
    },
    stack: ["Python", "RAG", "Chroma"],
    repo: "https://github.com/bryan-delacruz/nubbix-assist",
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
