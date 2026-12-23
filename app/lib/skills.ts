import type { Dictionary } from "~/lib/i18n/es";

/**
 * Conocimiento y tecnologías del portfolio, con el proyecto donde se aplicó cada uno.
 * Los nombres de grupo y las descripciones de los conceptos están en `lib/i18n`.
 */
const NODO = "Nodo-RAG";
const SENDA = "Senda-AI";
const MXFOOD = "MxFood-System";

export const CONCEPTS = [
  { id: "rag", project: NODO },
  { id: "mcp", project: SENDA },
  { id: "llms", project: NODO },
  { id: "embeddings", project: NODO },
  { id: "vectors", project: NODO },
  { id: "agents", project: SENDA },
] as const;

export interface Tech {
  name: string;
  image: string;
  projects: string[];
}

export const STACK: { group: keyof Dictionary["skills"]["groups"]; items: Tech[] }[] = [
  {
    group: "ai",
    items: [
      { name: "Ollama", image: "/skills/ollama.svg", projects: [NODO] },
      { name: "MCP", image: "/skills/modelcontextprotocol.svg", projects: [SENDA] },
    ],
  },
  {
    group: "backend",
    items: [
      { name: "Java", image: "/java.png", projects: [MXFOOD] },
      { name: "Spring Boot", image: "/springboot.png", projects: [MXFOOD] },
      { name: "Python", image: "/python.png", projects: [NODO] },
      { name: "FastAPI", image: "/skills/fastapi.svg", projects: [NODO] },
    ],
  },
  {
    group: "data",
    items: [
      { name: "PostgreSQL", image: "/skills/postgresql.svg", projects: [NODO] },
      { name: "MySQL", image: "/mysql.png", projects: [MXFOOD] },
      { name: "SQLite", image: "/skills/sqlite.svg", projects: [SENDA] },
    ],
  },
  {
    group: "frontend",
    items: [
      { name: "TypeScript", image: "/skills/typescript.svg", projects: [NODO] },
      { name: "JavaScript", image: "/javascript.png", projects: [SENDA] },
      { name: "React", image: "/react.png", projects: [NODO, SENDA] },
      { name: "Electron", image: "/skills/electron.svg", projects: [SENDA] },
      { name: "Tailwind CSS", image: "/tailwindcss.png", projects: ["Tecnology-Store", "LAKSHMI"] },
    ],
  },
  { group: "tools", items: [{ name: "Git", image: "/git.png", projects: [] }] },
];

/** Resumen que imprime la terminal del inicio. */
export const TERMINAL_SKILLS = [
  { name: "RAG", project: NODO },
  { name: "MCP", project: SENDA },
  { name: "Embeddings", project: NODO },
  { name: "pgvector", project: NODO },
  { name: "Ollama", project: NODO },
  { name: "FastAPI", project: NODO },
  { name: "Java", project: MXFOOD },
  { name: "Spring Boot", project: MXFOOD },
  { name: "TypeScript", project: NODO },
  { name: "React", project: `${NODO}, ${SENDA}` },
];
