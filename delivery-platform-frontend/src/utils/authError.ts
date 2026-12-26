import axios from "axios";

const GENERIC_ERROR =
  "Something went wrong while signing in. Please try again.";

interface BackendErrorPayload {
  message?: unknown;
  title?: unknown;
  detail?: unknown;
  errors?: unknown;
}

function extractFirstValidationError(errors: unknown): string | null {
  if (typeof errors !== "object" || errors === null) {
    return null;
  }

  for (const value of Object.values(errors)) {
    if (typeof value === "string" && value.trim()) {
      return value;
    }
    if (Array.isArray(value)) {
      const first = value.find(
        (item): item is string => typeof item === "string" && item.trim().length > 0
      );
      if (first) {
        return first;
      }
    }
  }

  return null;
}

function extractBackendMessage(data: unknown): string | null {
  if (typeof data !== "object" || data === null) {
    return null;
  }

  const payload = data as BackendErrorPayload;

  const validationError = extractFirstValidationError(payload.errors);

  if (validationError) {
    return validationError;
  }

  if (typeof payload.detail === "string" && payload.detail.trim()) {
    return payload.detail;
  }

  if (typeof payload.message === "string" && payload.message.trim()) {
    return payload.message;
  }

  if (typeof payload.title === "string" && payload.title.trim()) {
    return payload.title;
  }

  return null;
}
export interface LoginErrorMessageOptions {
  preferBackendUnauthorizedMessage?: boolean;
  unauthorizedMessage?: string;
}

export function getLoginErrorMessage(
  error: unknown,
  options?: LoginErrorMessageOptions
): string {
  if (!axios.isAxiosError(error)) {
    return GENERIC_ERROR;
  }

  if (!error.response) {
    if (error.code === "ECONNABORTED") {
      return "The request timed out. Please check your connection and try again.";
    }
    return "Unable to reach the server. Please check your connection and try again.";
  }

  const backendMessage = extractBackendMessage(error.response.data);

  switch (error.response.status) {
    case 400:
      return backendMessage ?? "Please check your email and password and try again.";
    case 401:
      if (options?.preferBackendUnauthorizedMessage && backendMessage) {
        return backendMessage;
      }
      return options?.unauthorizedMessage ?? "Invalid email or password.";
    case 403:
      return "You do not have permission to sign in.";
      case 409:
  return backendMessage ?? "An account with this email already exists.";
    case 500:
    case 502:
    case 503:
    case 504:
      return "The service is temporarily unavailable. Please try again later.";
    default:
      return backendMessage ?? GENERIC_ERROR;
  }
}
