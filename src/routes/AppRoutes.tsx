import { Route, Routes } from "react-router-dom";
import { ROUTE_CONFIG } from "@/routes/routeConfig";
import MainLayout from "@/layout/MainLayout";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {ROUTE_CONFIG.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Route>
    </Routes>
  );
}
