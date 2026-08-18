export type AuthErrorType =
  | "invalid_credentials"
  | "duplicate_account"
  | "network_error"
  | "validation_error"
  | "server_error"
  | "unknown";

export function determineAuthErrorType(error: unknown): AuthErrorType {
  const message = error instanceof Error ? error.message.toLowerCase() : "";

  if (message.includes("already registered") || message.includes("duplicate")) {
    return "duplicate_account";
  }
  if (message.includes("network") || message.includes("fetch")) {
    return "network_error";
  }
  if (message.includes("invalid") || message.includes("not found")) {
    return "invalid_credentials";
  }
  if (message.includes("validation") || message.includes("required")) {
    return "validation_error";
  }
  if (message.includes("server") || message.includes("500")) {
    return "server_error";
  }
  return "unknown";
}

export function getAuthErrorMessage(errorType: AuthErrorType): string {
  const messages: Record<AuthErrorType, string> = {
    invalid_credentials: "Invalid email or phone number. Please check and try again.",
    duplicate_account: "An account already uses this email or phone number. Please sign in instead or use different details.",
    network_error: "Network connection error. Please check your internet and try again.",
    validation_error: "Please fill in all required fields correctly.",
    server_error: "Server error. Please try again later.",
    unknown: "An unexpected error occurred. Please try again.",
  };

  return messages[errorType];
}
