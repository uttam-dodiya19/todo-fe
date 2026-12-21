import { createContext, useContext } from "react";
import type { AuthData, User } from "@/types/auth.types";

export interface AuthContextValue {
  user: User | null;
  login: (data: AuthData) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
