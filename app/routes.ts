import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("_index.tsx"), //for redirect
    route("map", "routes/map.tsx"),
/*     route("dashboard", "routes/dashboard.tsx"), */
/*     route("profile", "routes/profile.tsx"), */
    route("login", "routes/login.tsx"),
    route("logout", "routes/logout.tsx")
] satisfies RouteConfig;
