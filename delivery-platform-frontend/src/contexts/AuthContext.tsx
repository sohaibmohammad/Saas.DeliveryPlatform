import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import authService, { type LoginResponse } from "../services/auth/authService";
import tokenService from "../services/auth/tokenService";

const ROLE_CLAIM =
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

export interface User {
  id: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  loginWithGoogle: (googleIdToken: string) => Promise<User>;
  registerWithGoogle: (googleIdToken: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function decodeToken(token: string): User {
  const parts = token.split(".");
  const base64Url = parts[1];

  if (parts.length !== 3 || !base64Url) {
    throw new Error("Invalid token format.");
  }

  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "="
  );
  const jsonPayload = decodeURIComponent(
    atob(padded)
      .split("")
      .map((char) => `%${`00${char.charCodeAt(0).toString(16)}`.slice(-2)}`)
      .join("")
  );

  const payload: unknown = JSON.parse(jsonPayload);

  if (typeof payload !== "object" || payload === null) {
    throw new Error("Invalid token payload.");
  }

  const claims = payload as Record<string, unknown>;

  if (
    typeof claims.sub !== "string" ||
    typeof claims.email !== "string" ||
    typeof claims[ROLE_CLAIM] !== "string"
  ) {
    throw new Error("Missing required token claims.");
  }

  return {
    id: claims.sub,
    email: claims.email,
    role: claims[ROLE_CLAIM],
  };
}

function getInitialUser(): User | null {
  const token = tokenService.getAccessToken();

  if (!token) {
    return null;
  }

  try {
    return decodeToken(token);
  } catch {
    tokenService.removeTokens();
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getInitialUser);

  const completeLogin = async (
    request: Promise<LoginResponse>
  ): Promise<User> => {
    const response = await request;

    tokenService.setTokens(
      response.tokens.accessToken,
      response.tokens.refreshToken
    );

    const decodedUser = decodeToken(response.tokens.accessToken);
    setUser(decodedUser);

    return decodedUser;
  };

  const login = (email: string, password: string): Promise<User> =>
    completeLogin(authService.login({ email, password }));

  const loginWithGoogle = (googleIdToken: string): Promise<User> =>{
            console.log("3step");

   return completeLogin(authService.loginWithGoogle({ googleIdToken }));
    
  };

  const registerWithGoogle = (googleIdToken: string): Promise<User> =>
    completeLogin(authService.registerWithGoogle({ googleIdToken }));

 const logout = async (): Promise<void> => {
  try {
    const refreshToken = tokenService.getRefreshToken();

    if (refreshToken) {
      await authService.logout(refreshToken);
    }
  } finally {
    tokenService.removeTokens();
    setUser(null);
  }
};

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        login,
        loginWithGoogle,
        registerWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
