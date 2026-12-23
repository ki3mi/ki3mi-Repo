import type { Dictionary } from "./es";

export const en: Dictionary = {
  meta: {
    title: "Jose Ccente Mejia | Full-Stack & AI Developer",
    description:
      "Systems Engineering student and Full Stack developer. Web applications and AI assistants with React, Spring Boot, FastAPI, RAG, MCP and local models.",
  },
  layout: {
    menu: "Toggle menu",
    language: "Language",
  },
  error: {
    title: "Error",
    generic: "An unexpected error occurred.",
    notFound: "The requested page could not be found.",
  },
  hero: {
    boot: [
      "[  OK  ] Loading kernel modules...",
      "[  OK  ] Initializing dev environment v2.0.4",
      "[  OK  ] Mounting /workspace",
      "[  OK  ] Starting web services...",
      "[  OK  ] Full-stack developer system ready.",
    ],
    roleLabel: "role",
    role: "Full-Stack & AI Developer",
    statusLabel: "status",
    status: "Ready to build",
    intro:
      "Systems Engineering student and Full Stack developer in training. I build web applications and AI assistants with React, Spring Boot, FastAPI, RAG, MCP and local models.",
    greeting: { before: "My name is Jose Ccente, or ", after: " to my friends" },
  },
  about: {
    title: "About_Me",
    hello: "Hello world!",
    bio: "I'm a Systems Engineering student and Full Stack developer in training. I build web applications with React, Java, Spring Boot, FastAPI and SQL databases, and bring AI into them: RAG assistants over their own data, MCP servers for agents and models that run locally.",
    goal: "I'm always looking to learn new technologies and create solutions that work, scale and hold up in quality.",
    photo: "Photo of Jose Ccente Mejia",
    stats: {
      specialty: { label: "specialty", value: "Full Stack + AI" },
      stack: { label: "stack", value: "Spring Boot + FastAPI" },
      location: { label: "location", value: "Huancayo, Peru" },
      level: { label: "level", value: "Jr. Dev" },
    },
  },
  skills: {
    knowledgeTitle: "AI_Knowledge",
    knowledgeIntro: "AI concepts I have put to work, and the project where each one runs.",
    stackTitle: "Tech_Stack",
    stackIntro: "The tools behind my projects.",
    usedIn: (project) => `Used in ${project}: view projects`,
    concepts: {
      rag: {
        name: "RAG",
        detail:
          "Hybrid retrieval that combines vector similarity with SQL filters. Answers cite real products, and off-topic questions are declined.",
      },
      mcp: {
        name: "MCP",
        detail:
          "A local MCP server with its own read and write tools, permissions per course and setup for five AI clients.",
      },
      llms: {
        name: "LLMs",
        detail:
          "A small model, qwen3:1.7b, running locally with Ollama. It gets a bounded context, and plain rules decide before it runs.",
      },
      embeddings: {
        name: "Embeddings",
        detail:
          "Catalog and questions become 1024-dimension vectors with bge-m3. Content hashes avoid indexing the same text twice.",
      },
      vectors: {
        name: "Vector databases",
        detail: "pgvector with an HNSW index and cosine distance, in the same PostgreSQL that holds the store.",
      },
      agents: {
        name: "AI agents & automation",
        detail:
          "Agents like Claude Code, Codex or Gemini CLI read the study material and record progress through tool calls.",
      },
    },
    groups: {
      ai: "ai",
      backend: "backend",
      data: "data",
      frontend: "frontend & desktop",
      tools: "tools",
    },
  },
  projects: {
    title: "Projects",
    intro: "A selection of projects I've built. Each one taught me something new.",
    more: "More projects available on request",
    repo: "repo",
    link: "link",
    preview: (project) => `Preview of ${project}`,
    descriptions: {
      "Senda-AI":
        "Open source desktop app (Electron + React) to organize courses, materials and study progress locally, with a built-in MCP server that lets AI agents query content and register progress. (Espacio de estudio)",
      "MxFood-System":
        "A web application developed with Spring Boot 3 and Java 17 for managing a Mexican restaurant. It provides a comprehensive POS (Point of Sale) system featuring menu management, sales, delivery orders, user management, and metrics.",
      "Tecnology-Store": "Landing page and product catalog for Tecnology store with Next.js and Tailwind CSS.",
      "Nodo-RAG":
        "Online store with a RAG assistant that answers from its own catalog, reading prices and stock live from PostgreSQL. Hybrid retrieval with pgvector and local models through Ollama, plus an admin panel.",
      TheMazeWarrior:
        "A platformer game featuring jumping, dashing, double-jumping, lives, and coin collection mechanics. Developed using C# and Unity.",
      LAKSHMI:
        "A landing page for a music producer built with Next.js and Supabase. The page leverages a Retro Synthwave aesthetic and Parallax animations. (Under construction)",
    },
  },
  contact: {
    title: "Contact",
    intro: "Have a project in mind or just want to say hi? Drop me a message.",
    online: "find_me_online",
    email: "Email",
    whatsappMessage: "Hi Jose! I saw your portfolio and would like to get in touch.",
    name: "enter_name",
    namePlaceholder: "John Developer",
    emailField: "enter_email",
    emailPlaceholder: "john@example.com",
    message: "compose_message",
    messagePlaceholder: "Hello! I'd like to...",
    send: "$ ./send_message",
    sending: "Sending...",
    sent: "✓ Message sent!",
    failed: "ERR: message not sent. Try again or email me directly.",
  },
  footer: {
    builtWith: "built with",
    fromScratch: "from scratch",
    source: "source",
  },
};
