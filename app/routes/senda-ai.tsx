import type { Route } from "./+types/senda-ai";
import { SendaLanding } from "~/components/landing/SendaLanding";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Senda-AI · Espacio de estudio | Jose Ccente Mejia" },
    {
      name: "description",
      content:
        "Senda-AI (Espacio de estudio): aplicación de escritorio open source para organizar cursos, materiales y avance, con servidor MCP local para clientes de IA.",
    },
  ];
}

export default function SendaAiRoute() {
  return <SendaLanding />;
}
