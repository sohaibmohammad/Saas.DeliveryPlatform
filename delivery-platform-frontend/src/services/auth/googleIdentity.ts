const GIS_SCRIPT_ID = "google-identity-services";
const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

interface GoogleCredentialResponse {
  credential?: string;
  select_by?: string;
}

interface PromptMomentNotification {
  isDisplayed(): boolean;
  isNotDisplayed(): boolean;
  isSkippedMoment(): boolean;
  isDismissedMoment(): boolean;
  getNotDisplayedReason(): string;
  getSkippedReason(): string;
  getDismissedReason(): string;
}

interface GoogleAccountsId {
  initialize(config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
    use_fedcm_for_prompt?: boolean;
    cancel_on_tap_outside?: boolean;
  }): void;
  prompt(listener?: (notification: PromptMomentNotification) => void): void;
  cancel(): void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
  }
}

export class GoogleSignInError extends Error {
  readonly cancelled: boolean;

  constructor(message: string, cancelled = false) {
    super(message);
    this.name = "GoogleSignInError";
    this.cancelled = cancelled;
  }
}

interface PendingGoogleRequest {
  resolve: (token: string) => void;
  reject: (error: Error) => void;
  settled: boolean;
}

let scriptPromise: Promise<void> | null = null;
let initializedClientId: string | null = null;
let pendingRequest: PendingGoogleRequest | null = null;

function getClientId(): string {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
  if (!clientId) {
    throw new GoogleSignInError(
      "Google sign-in is not configured. Please contact support."
    );
  }
  return clientId;
}

function settlePending(
  request: PendingGoogleRequest,
  outcome: { token: string } | { error: Error }
): void {
  if (request.settled) {
    return;
  }

  request.settled = true;
  if (pendingRequest === request) {
    pendingRequest = null;
  }

  if ("token" in outcome) {
    request.resolve(outcome.token);
  } else {
    request.reject(outcome.error);
  }
}

function loadGoogleIdentityScript(): Promise<void> {
  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById(GIS_SCRIPT_ID);
    const script =
      existingScript instanceof HTMLScriptElement
        ? existingScript
        : document.createElement("script");

    if (!existingScript) {
      script.id = GIS_SCRIPT_ID;
      script.src = GIS_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    script.onload = () => {
      if (window.google?.accounts?.id) {
        resolve();
      } else {
        scriptPromise = null;
        reject(
          new GoogleSignInError(
            "Google sign-in could not be loaded. Please try again."
          )
        );
      }
    };

    script.onerror = () => {
      scriptPromise = null;
      reject(
        new GoogleSignInError(
          "Google sign-in could not be loaded. Please try again."
        )
      );
    };
  });

  return scriptPromise;
}

function getNotDisplayedMessage(reason: string): string {
  switch (reason) {
    case "browser_not_supported":
    case "unknown_reason":
      return "Google sign-in is not available in this browser. Please try another browser or sign in with email.";
    case "unregistered_origin":
    case "missing_client_id":
    case "invalid_client":
      return "Google sign-in is not configured for this site. Please contact support.";
    case "secure_http_required":
      return "Google sign-in requires a secure connection.";
    case "suppressed_by_user":
      return "Google sign-in was dismissed.";
    default:
      return "Google sign-in is not available right now. Please try again or sign in with email.";
  }
}

export async function requestGoogleIdToken(): Promise<string> {
  const clientId = getClientId();
  await loadGoogleIdentityScript();
  console.log("2step");
  

  const accountsId = window.google?.accounts?.id;
  if (!accountsId) {
    throw new GoogleSignInError(
      "Google sign-in could not be loaded. Please try again."
    );
  }

  if (pendingRequest && !pendingRequest.settled) {

    settlePending(pendingRequest, {
      error: new GoogleSignInError("Google sign-in was cancelled.", true),
    });
    accountsId.cancel();
  }

  if (initializedClientId !== clientId) {
    accountsId.initialize({
      client_id: clientId,
      callback: (response) => {
        const activeRequest = pendingRequest;
        if (!activeRequest) {
          return;
        }

        if (!response.credential) {
          settlePending(activeRequest, {
            error: new GoogleSignInError(
              "Google did not return a sign-in credential. Please try again."
            ),
          });
          return;
        }

        settlePending(activeRequest, { token: response.credential });
      },
      use_fedcm_for_prompt: true,
      cancel_on_tap_outside: false,
    });

    initializedClientId = clientId;
  }

  return new Promise<string>((resolve, reject) => {
    const request: PendingGoogleRequest = { resolve, reject, settled: false };
    pendingRequest = request;

    accountsId.prompt((notification) => {
      if (request.settled) {
        return;
      }

      if (notification.isDisplayed()) {
        return;
      }

      if (notification.isSkippedMoment()) {
        const reason = notification.getSkippedReason();
        settlePending(request, {
          error: new GoogleSignInError(
            reason === "user_cancel"
              ? "Google sign-in was cancelled."
              : "Google sign-in was not completed. Please try again.",
            true
          ),
        });
        return;
      }

      if (notification.isDismissedMoment()) {
        settlePending(request, {
          error: new GoogleSignInError("Google sign-in was cancelled.", true),
        });
        return;
      }

      if (notification.isNotDisplayed()) {
        const reason = notification.getNotDisplayedReason();
        settlePending(request, {
          error: new GoogleSignInError(getNotDisplayedMessage(reason), false),
        });
      }
    });
  });
}
