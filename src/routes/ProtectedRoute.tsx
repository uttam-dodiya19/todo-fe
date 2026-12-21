import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/utils/constants";

export function ProtectedRoute() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
}

// The reverse: login and register are only for signed-out visitors.
export function GuestRoute() {
  const { user } = useAuth();
  return user ? <Navigate to={ROUTES.TODOS} replace /> : <Outlet />;
}
