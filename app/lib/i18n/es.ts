/** Textos en español. Definen la forma que debe cumplir el resto de idiomas. */
export const es = {
  meta: {
    title: "Jose Ccente Mejia | Desarrollador Full-Stack y de IA",
    description:
      "Estudiante de Ingeniería de Sistemas y desarrollador Full Stack. Aplicaciones web y asistentes de IA con React, Spring Boot, FastAPI, RAG, MCP y modelos locales.",
  },
  layout: {
    menu: "Abrir o cerrar el menú",
    language: "Idioma",
  },
  error: {
    title: "Error",
    generic: "Ha ocurrido un error inesperado.",
    notFound: "No se ha encontrado la página que buscas.",
  },
  hero: {
    boot: [
      "[  OK  ] Cargando módulos del kernel...",
      "[  OK  ] Iniciando entorno de desarrollo v2.0.4",
      "[  OK  ] Montando /workspace",
      "[  OK  ] Arrancando servicios web...",
      "[  OK  ] Sistema full-stack listo.",
    ],
    roleLabel: "rol",
    role: "Desarrollador Full-Stack y de IA",
    statusLabel: "estado",
    status: "Listo para construir",
    intro:
      "Estudiante de Ingeniería de Sistemas y desarrollador Full Stack en formación. Construyo aplicaciones web y asistentes de IA con React, Spring Boot, FastAPI, RAG, MCP y modelos locales.",
    greeting: { before: "Me llamo Jose Ccente, o ", after: " para los amigos" },
  },
  about: {
    title: "Perfil",
    hello: "¡Hola, mundo!",
    bio: "Soy estudiante de Ingeniería de Sistemas y desarrollador Full Stack en formación. Construyo aplicaciones web con React, Java, Spring Boot, FastAPI y bases de datos SQL, y les integro IA: asistentes RAG sobre datos propios, servidores MCP para agentes y modelos que se ejecutan en local.",
    goal: "Siempre busco aprender nuevas tecnologías y crear soluciones funcionales, escalables y de calidad.",
    photo: "Foto de Jose Ccente Mejia",
    stats: {
      specialty: { label: "especialidad", value: "Full Stack + IA" },
      stack: { label: "stack", value: "Spring Boot + FastAPI" },
      location: { label: "ubicación", value: "Huancayo, Junín" },
      level: { label: "nivel", value: "Jr. Dev" },
    },
  },
  skills: {
    knowledgeTitle: "IA_Aplicada",
    knowledgeIntro: "Conceptos de IA que he puesto en práctica y el proyecto donde funciona cada uno.",
    stackTitle: "Mi_Stack",
    stackIntro: "Las herramientas detrás de mis proyectos.",
    usedIn: (project: string) => `Usado en ${project}: ver proyectos`,
    concepts: {
      rag: {
        name: "RAG",
        detail:
          "Recuperación híbrida que combina similitud vectorial y filtros SQL. Las respuestas citan productos reales y se rechaza lo que no trata de la tienda.",
      },
      mcp: {
        name: "MCP",
        detail:
          "Un servidor MCP local con sus propias herramientas de lectura y escritura, permisos por curso y configuración para cinco clientes de IA.",
      },
      llms: {
        name: "LLMs",
        detail:
          "Un modelo pequeño, qwen3:1.7b, ejecutado en local con Ollama. Recibe un contexto acotado y unas reglas deciden antes de que intervenga.",
      },
      embeddings: {
        name: "Embeddings",
        detail:
          "bge-m3 convierte el catálogo y las preguntas en vectores de 1024 dimensiones. Un hash del contenido evita indexar dos veces el mismo texto.",
      },
      vectors: {
        name: "Bases de datos vectoriales",
        detail: "pgvector con índice HNSW y distancia de coseno, en la misma PostgreSQL que guarda la tienda.",
      },
      agents: {
        name: "Agentes de IA y automatización",
        detail:
          "Agentes como Claude Code, Codex o Gemini CLI leen el material de estudio y registran el avance mediante herramientas.",
      },
    },
    groups: {
      ai: "ia",
      backend: "backend",
      data: "datos",
      frontend: "frontend y escritorio",
      tools: "herramientas",
    },
  },
  projects: {
    title: "Proyectos",
    intro: "Una selección de proyectos que he construido. Cada uno me enseñó algo nuevo.",
    more: "Más proyectos disponibles si los pides",
    repo: "repo",
    link: "web",
    preview: (project: string) => `Vista previa de ${project}`,
    descriptions: {
      "Senda-AI":
        "Aplicación de escritorio open source (Electron + React) para organizar cursos, materiales y avance en local, con un servidor MCP que permite a los agentes de IA consultar el contenido y registrar el progreso. (Espacio de estudio)",
      "MxFood-System":
        "Aplicación web con Spring Boot 3 y Java 17 para gestionar un restaurante mexicano. Incluye un punto de venta (POS) completo con gestión del menú, ventas, pedidos a domicilio, usuarios y métricas.",
      "Tecnology-Store": "Landing page y catálogo de productos para la tienda Tecnology, con Next.js y Tailwind CSS.",
      "Nodo-RAG":
        "Tienda online con un asistente RAG que responde con su propio catálogo y lee precios y existencias en vivo de PostgreSQL. Recuperación híbrida con pgvector y modelos locales con Ollama, además de un panel de administración.",
      TheMazeWarrior:
        "Juego de plataformas con saltos, doble salto, impulso, vidas y recolección de monedas. Desarrollado con C# y Unity.",
      LAKSHMI:
        "Landing page para una productora musical, creada con Next.js y Supabase. Combina una estética retro synthwave con animaciones parallax. (En construcción)",
    },
  },
  contact: {
    title: "Contacto",
    intro: "¿Tienes un proyecto en mente o solo quieres saludar? Escríbeme.",
    online: "mis_redes",
    email: "Correo",
    whatsappMessage: "¡Hola, Jose! Vi tu portfolio y me gustaría contactarte.",
    name: "tu_nombre",
    namePlaceholder: "Juana Desarrolladora",
    emailField: "tu_correo",
    emailPlaceholder: "juana@ejemplo.com",
    message: "tu_mensaje",
    messagePlaceholder: "¡Hola! Me gustaría...",
    send: "$ ./send_message",
    sending: "Enviando...",
    sent: "✓ ¡Mensaje enviado!",
    failed: "ERR: no se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por correo.",
  },
  footer: {
    builtWith: "hecho con",
    fromScratch: "desde cero",
    source: "código",
  },
};

export type Dictionary = typeof es;
