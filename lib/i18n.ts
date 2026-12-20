export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Ruta pública de cada idioma: el idioma por defecto vive en la raíz (/), el resto en /{lang}. */
export function localePath(lang: Locale): string {
  return lang === defaultLocale ? "/" : `/${lang}`;
}

/** Texto bilingüe: cada campo traducible lleva su versión en ambos idiomas. */
export type Localized = Record<Locale, string>;

export const ui = {
  es: {
    nav: { experience: "Experiencia", projects: "Proyectos", skills: "Stack", education: "Educación", contact: "Contacto" },
    menu: { open: "Abrir menú", close: "Cerrar menú", label: "Navegación principal" },
    role: "AI Software Engineer · Full Stack",
    portfolio: "Portafolio",
    available: "Remoto · UTC-5 · Inglés fluido",
    headline: { lead: "De la necesidad de negocio al software en producción,", tail: "de punta a punta, con IA." },
    stackLine: { base: "React · Next.js · TypeScript · Node.js · Python", ai: "+ LLMs · RAG · agentes · MCP" },
    intro:
      "AI Software Engineer full stack con más de 4 años desarrollando software. Construyo aplicaciones web en producción con React, Next.js, TypeScript y Node.js, y sistemas de IA con LLMs, RAG, agentes y MCP. Desarrollo con agentic engineering, orquestando agentes de IA de la especificación a la validación. Mi trabajo actual llega a marcas globales en 7 países de LATAM, y en paralelo lanzo productos propios de punta a punta.",
    ctaProjects: "Ver proyectos",
    ctaContact: "Contactar",
    ctaCv: "Solicitar CV",
    cvRequest: {
      title: "Recibir CV en PDF",
      subtitle: "Déjame tu correo y te envío mi CV actualizado en PDF en segundos.",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "nombre@empresa.com",
      companyLabel: "Empresa o rol (opcional)",
      companyPlaceholder: "Ej. Acme · Senior Full Stack / AI",
      submit: "Enviar CV a mi correo",
      sending: "Enviando…",
      successSentTitle: "¡CV enviado!",
      successSentBody: "Revisa tu bandeja de entrada (o spam) en unos segundos. También puedes responder ese correo para conversar.",
      successQueuedTitle: "¡Solicitud recibida!",
      successQueuedBody: "Recibí tu solicitud y te enviaré mi CV a tu correo muy pronto.",
      close: "Cerrar",
      errors: {
        invalid: "Ingresa un correo electrónico válido.",
        unavailable: "El envío automático no está disponible ahora. Escríbeme directo a bryan.delacruza@gmail.com.",
        failed: "No se pudo procesar tu solicitud. Inténtalo de nuevo o escríbeme directo.",
        rateLimited: "Ya recibimos una solicitud reciente para este correo o IP. Revisa tu bandeja o escríbeme directo.",
      },
    },
    caseStudy: {
      trigger: "Caso de estudio",
      problem: "Problema",
      architecture: "Arquitectura y seguridad",
      metrics: "Resultados medidos",
      tradeoffs: "Decisiones y trade-offs",
      close: "Cerrar caso de estudio",
    },
    stats: [
      { value: "20+", label: "marcas globales atendidas" },
      { value: "7", label: "países de LATAM" },
      { value: "4+", label: "años en software de producción" },
    ],
    experienceTitle: "Experiencia",
    experienceLead: "Del QA y los pagos a apps web de producción a escala.",
    present: "Actualidad",
    projectsTitle: "Proyectos",
    projectsLead:
      "Productos y sistemas de IA que diseño, construyo y despliego por mi cuenta. Algunos repos son privados; en esos el demo está abierto.",
    moreProjectsTitle: "Más proyectos",
    demo: "Demo",
    code: "Código",
    privateCode: "Código privado",
    skillsTitle: "Stack",
    educationTitle: "Educación",
    rankingCaption: "PUCP en el QS World University Rankings 2027",
    contactTitle: "Hablemos",
    copyEmail: "Copiar",
    copiedEmail: "¡Copiado!",
    contactLead:
      "Disponible para un puesto full time 100% remoto, proyectos por contrato y consultoría en desarrollo web e IA. ¿Prefieres conversar primero? Escríbeme y agendamos 20 minutos.",
    engagement: {
      title: "Cómo podemos trabajar",
      items: [
        { title: "Full time", body: "Me sumo a tu equipo como AI Software Engineer full stack." },
        { title: "Proyecto por contrato", body: "Construyo y lanzo un producto o funcionalidad de punta a punta." },
        { title: "Consultoría", body: "Reviso tu arquitectura, rendimiento web o adopción de IA y te dejo un plan accionable." },
      ],
    },
    contactForm: {
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      messagePlaceholder: "Cuéntame sobre el rol, el proyecto o lo que quieras conversar…",
      interest: "¿Qué buscas? (opcional)",
      interestOptions: {
        none: "Elige una opción",
        fulltime: "Full time",
        contract: "Proyecto por contrato",
        consulting: "Consultoría",
        chat: "Solo conversar",
      },
      submit: "Enviar mensaje",
      sending: "Enviando…",
      successTitle: "¡Mensaje enviado!",
      successBody: "Gracias por escribir. Te respondo a tu correo pronto.",
      errors: {
        invalid: "Revisa los campos: nombre, un email válido y un mensaje de al menos 10 caracteres.",
        unavailable: "El formulario no está disponible ahora. Escríbeme directo al correo de abajo.",
        failed: "No se pudo enviar. Inténtalo de nuevo o escríbeme directo al correo de abajo.",
        rateLimited: "Demasiados mensajes seguidos. Espera unos minutos o escríbeme directo al correo de abajo.",
      },
    },
    contactAlt: "O escríbeme directo",
    previewAlt: "Captura de",
    footer: "Hecho con Next.js y desplegado en Vercel.",
    switchLang: "English",
    toggleTheme: "Cambiar tema",
    notFound: {
      title: "Página no encontrada",
      body: "La página que buscas no existe o se movió.",
      /** {s} = segundos que faltan */
      redirect: "Te llevo a la página de inicio en {s}s…",
      cta: "Ir al inicio",
    },
  },
  en: {
    nav: { experience: "Experience", projects: "Projects", skills: "Stack", education: "Education", contact: "Contact" },
    menu: { open: "Open menu", close: "Close menu", label: "Main navigation" },
    role: "AI Software Engineer · Full Stack",
    portfolio: "Portfolio",
    available: "Remote · UTC-5 · Fluent English",
    headline: { lead: "From business need to production software,", tail: "end to end, with AI." },
    stackLine: { base: "React · Next.js · TypeScript · Node.js · Python", ai: "+ LLMs · RAG · agents · MCP" },
    intro:
      "Full stack AI Software Engineer with 4+ years in software development. I build production web applications with React, Next.js, TypeScript and Node.js, and AI systems with LLMs, RAG, agents and MCP. I build with agentic engineering, orchestrating AI agents from specification to validation. My current work reaches global brands across 7 LATAM countries, and I launch my own products end to end on the side.",
    ctaProjects: "See projects",
    ctaContact: "Get in touch",
    ctaCv: "Request CV",
    cvRequest: {
      title: "Get CV by email",
      subtitle: "Leave your email and I'll send my updated PDF resume right to your inbox.",
      emailLabel: "Work or personal email",
      emailPlaceholder: "name@company.com",
      companyLabel: "Company or role (optional)",
      companyPlaceholder: "e.g. Acme · Senior Full Stack / AI",
      submit: "Send CV to my email",
      sending: "Sending…",
      successSentTitle: "CV sent!",
      successSentBody: "Check your inbox (or spam folder) in a few seconds. Feel free to reply directly to that email to connect.",
      successQueuedTitle: "Request received!",
      successQueuedBody: "I received your request and will send my CV straight to your email shortly.",
      close: "Close",
      errors: {
        invalid: "Please enter a valid email address.",
        unavailable: "Automated delivery isn't available right now. Email me directly at bryan.delacruza@gmail.com.",
        failed: "Couldn't process your request. Try again or email me directly.",
        rateLimited: "We already received a recent request for this email or IP. Check your inbox or email me directly.",
      },
    },
    caseStudy: {
      trigger: "Case study",
      problem: "Problem",
      architecture: "Architecture & security",
      metrics: "Measured results",
      tradeoffs: "Design decisions & trade-offs",
      close: "Close case study",
    },
    stats: [
      { value: "20+", label: "global brands served" },
      { value: "7", label: "LATAM countries" },
      { value: "4+", label: "years shipping production software" },
    ],
    experienceTitle: "Experience",
    experienceLead: "From QA and payments to production web apps at scale.",
    present: "Present",
    projectsTitle: "Projects",
    projectsLead:
      "Products and AI systems I design, build and ship on my own. Some repos are private; for those, the demo is open.",
    moreProjectsTitle: "More projects",
    demo: "Demo",
    code: "Code",
    privateCode: "Private code",
    skillsTitle: "Stack",
    educationTitle: "Education",
    rankingCaption: "PUCP in the QS World University Rankings 2027",
    contactTitle: "Let's talk",
    copyEmail: "Copy",
    copiedEmail: "Copied!",
    contactLead:
      "Open to 100% remote full-time roles, contract projects and consulting on web and AI. Rather talk first? Write me and we'll book 20 minutes.",
    engagement: {
      title: "Ways to work together",
      items: [
        { title: "Full time", body: "I join your team as a full stack AI Software Engineer." },
        { title: "Contract project", body: "I build and launch a product or feature end to end." },
        { title: "Consulting", body: "I review your architecture, web performance or AI adoption and leave you an actionable plan." },
      ],
    },
    contactForm: {
      name: "Name",
      email: "Email",
      message: "Message",
      messagePlaceholder: "Tell me about the role, the project or what you'd like to talk about…",
      interest: "What are you looking for? (optional)",
      interestOptions: {
        none: "Choose an option",
        fulltime: "Full time",
        contract: "Contract project",
        consulting: "Consulting",
        chat: "Just a chat",
      },
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent!",
      successBody: "Thanks for reaching out. I'll reply to your email soon.",
      errors: {
        invalid: "Check the fields: a name, a valid email and a message of at least 10 characters.",
        unavailable: "The form isn't available right now. Email me directly below.",
        failed: "Couldn't send it. Try again or email me directly below.",
        rateLimited: "Too many messages in a row. Wait a few minutes or email me directly below.",
      },
    },
    contactAlt: "Or email me directly",
    previewAlt: "Screenshot of",
    footer: "Built with Next.js and deployed on Vercel.",
    switchLang: "Español",
    toggleTheme: "Toggle theme",
    notFound: {
      title: "Page not found",
      body: "The page you're looking for doesn't exist or was moved.",
      /** {s} = seconds left */
      redirect: "Redirecting to the home page in {s}s…",
      cta: "Go home now",
    },
  },
} as const;

export type UI = (typeof ui)[Locale];
