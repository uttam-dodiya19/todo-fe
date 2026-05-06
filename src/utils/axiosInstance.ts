import axios from "axios";
import type { ApiErrorBody } from "@/types/api.types";

const baseURL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") ?? "http://localhost:3000/api";

export const axiosInstance = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
  timeout: 15_000,
});

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const data = error.response?.data;
    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (error.message) return error.message;
  }
  if (error instanceof Error) return error.message;
  return "Something went wrong";
}
