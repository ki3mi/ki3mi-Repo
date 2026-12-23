import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("routes/home.tsx", [index("routes/es.tsx"), route("en", "routes/en.tsx")]),
  route("/senda-ai", "routes/senda-ai.tsx"),
] satisfies RouteConfig;
