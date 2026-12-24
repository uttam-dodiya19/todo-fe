export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface AuthData {
  user: User;
  token: string;
}

export interface AuthResponse {
  message: string;
  data: AuthData;
}
