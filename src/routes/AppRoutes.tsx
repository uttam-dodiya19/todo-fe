import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/layout/MainLayout";
import { HomePage } from "@/pages/Home/HomePage";
import { ROUTES } from "@/routes/routeConfig";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
      </Route>
    </Routes>
  );
}
