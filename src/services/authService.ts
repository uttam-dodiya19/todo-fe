import axiosInstance from "@/utils/axiosInstance";
import type { AuthResponse } from "@/types/auth.types";
import type { LoginFormData, RegisterFormData } from "@/utils/authValidation";

export async function registerUser(payload: RegisterFormData) {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/register",
    payload,
  );
  return response.data;
}

export async function loginUser(payload: LoginFormData) {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/login",
    payload,
  );
  return response.data;
}
