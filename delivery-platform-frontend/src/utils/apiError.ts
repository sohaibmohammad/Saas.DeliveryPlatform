import axios from "axios";

interface ApiErrorPayload {
  message?: unknown;
  title?: unknown;
  detail?: unknown;
  errors?: unknown;
}

function extractFirstValidationError(errors: unknown): string | null {
  if (typeof errors !== "object" || errors === null) return null;
  for (const value of Object.values(errors)) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (Array.isArray(value)) {
      const first = value.find(
        (item): item is string => typeof item === "string" && item.trim().length > 0
      );
      if (first) return first.trim();
    }
  }
  return null;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) return fallback;

  if (!error.response) {
    return error.code === "ECONNABORTED"
      ? "The request timed out. Please try again."
      : "Unable to reach the server. Please check your connection and try again.";
  }

  const data: unknown = error.response.data;
  if (typeof data === "object" && data !== null) {
    const payload = data as ApiErrorPayload;
    const validationError = extractFirstValidationError(payload.errors);
    if (validationError) return validationError;
    for (const field of [payload.detail, payload.message, payload.title]) {
      if (typeof field === "string" && field.trim()) return field.trim();
    }
  }

  if (error.response.status === 401) {
    return "Your session has expired. Please sign in again.";
  }
  if (error.response.status === 403) {
    return "You do not have permission to perform this action.";
  }

  return fallback;
}
