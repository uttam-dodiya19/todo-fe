export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthData {
  user: User;
  token: string;
}

export interface AuthResponse {
  message: string;
  data: AuthData;
}
