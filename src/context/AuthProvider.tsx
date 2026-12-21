import { useState, type ReactNode } from "react";
import { AuthContext } from "@/hooks/useAuth";
import { useAppDispatch } from "@/store/hooks";
import { resetTodos } from "@/store/slices/todoSlice";
import type { AuthData } from "@/types/auth.types";
import { clearAuth, getStoredUser, saveAuth } from "@/utils/authStorage";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  // Read during the first render, so a signed-in user never sees the login page.
  const [user, setUser] = useState(getStoredUser);

  const login = (data: AuthData) => {
    // Drop whatever the previous session left in the store.
    dispatch(resetTodos());
    saveAuth(data);
    setUser(data.user);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>;
}
