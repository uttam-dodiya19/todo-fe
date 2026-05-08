import Dashboard from "@/pages/Dashboard";
import Todos from "@/pages/Todos";

export const ROUTES = {
  DASHBOARD: "/",
  TODOS: "/todos",
} as const;

export const ROUTE_CONFIG = [
  {
    path: ROUTES.DASHBOARD,
    title: "Dashboard",
    element: <Dashboard />,
  },
  {
    path: ROUTES.TODOS,
    title: "Todos",
    element: <Todos />,
  },
] as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
