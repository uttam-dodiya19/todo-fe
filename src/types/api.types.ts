export interface ApiErrorBody {
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
}
