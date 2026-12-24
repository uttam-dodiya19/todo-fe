import { useCallback, useMemo, useState, type ReactNode } from "react";
import { AuthContext } from "@/hooks/useAuth";
import { useAppDispatch } from "@/store/hooks";
import { resetTodos } from "@/store/slices/todoSlice";
import type { AuthData } from "@/types/auth.types";
import { clearAuth, getStoredUser, saveAuth } from "@/utils/authStorage";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  // Read during the first render, so a signed-in user never sees the login page.
  const [user, setUser] = useState(getStoredUser);

  const login = useCallback(
    (data: AuthData) => {
      // Drop whatever the previous session left in the store.
      dispatch(resetTodos());
      saveAuth(data);
      setUser(data.user);
    },
    [dispatch],
  );

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    dispatch(resetTodos());
  }, [dispatch]);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext value={value}>{children}</AuthContext>;
}
