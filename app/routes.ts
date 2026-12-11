import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/senda-ai", "routes/senda-ai.tsx"),
] satisfies RouteConfig;
