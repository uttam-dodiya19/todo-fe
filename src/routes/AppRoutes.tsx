import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTE_CONFIG } from "@/routes/routeConfig";
import { GuestRoute, ProtectedRoute } from "@/routes/ProtectedRoute";
import MainLayout from "@/layout/MainLayout";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import { ROUTES } from "@/utils/constants";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          {ROUTE_CONFIG.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>
        {/* "/" and unknown paths land on the list */}
        <Route path="*" element={<Navigate to={ROUTES.TODOS} replace />} />
      </Route>
    </Routes>
  );
}
