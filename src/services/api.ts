import axios from "axios";
import { env } from "@/lib/env";
import type { ApiErrorResponse } from "@/types/api";

export const api = axios.create({
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const isMockMode = env.NEXT_PUBLIC_USE_MOCK_DATA;

export function getErrorMessage(
  error: unknown,
  fallback = "Request failed"
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? error.message ?? fallback;
  }

  if (error instanceof Error) return error.message;

  return fallback;
}
