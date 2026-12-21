import type { AuthData, User } from "@/types/auth.types";

// The only file that touches stored auth data, so the move to cookies stays local.
const TOKEN_KEY = "token";
const USER_KEY = "user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export function getStoredUser(): User | null {
  const user = localStorage.getItem(USER_KEY);
  if (!getToken() || !user) return null;
  try {
    return JSON.parse(user) as User;
  } catch {
    return null;
  }
}

export function saveAuth({ user, token }: AuthData) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
