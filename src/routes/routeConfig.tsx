import Todos from "@/pages/Todos";
import { ROUTES } from "@/utils/constants";

export const ROUTE_CONFIG = [
  {
    path: ROUTES.TODOS,
    title: "Todos",
    element: <Todos />,
  },
] as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
