import axiosInstance from "../api/axiosInstance";
import tokenService from "./tokenService";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface GoogleLoginRequest {
  googleIdToken: string;
}

export interface LoginResponse {
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

interface GoogleRegisterResponse {
  token: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await axiosInstance.post<LoginResponse>(
      "/Auth/Login",
      data
    );

    tokenService.setTokens(
      response.data.tokens.accessToken,
      response.data.tokens.refreshToken
    );

    return response.data;
  
},
async logout(refreshToken: string): Promise<void> {
  await axiosInstance.post("/Auth/logout", {
    refreshToken,
  });
},
  async loginWithGoogle(data: GoogleLoginRequest): Promise<LoginResponse> {
    const response = await axiosInstance.post<LoginResponse>(
      "/Auth/google/login",
      data
    );

    tokenService.setTokens(
      response.data.tokens.accessToken,
      response.data.tokens.refreshToken
    );

    return response.data;
  },

  async registerWithGoogle(
    data: GoogleLoginRequest
  ): Promise<LoginResponse> {
    const response = await axiosInstance.post<GoogleRegisterResponse>(
      "/Auth/google/register",
      data
    );

    const normalized: LoginResponse = {
      tokens: {
        accessToken: response.data.token,
        refreshToken: "",
      },
    };

    tokenService.setTokens(
      normalized.tokens.accessToken,
      normalized.tokens.refreshToken
    );

    return normalized;
  },

  async register(data: RegisterRequest) {
    const response = await axiosInstance.post("/Auth/Register", data);

    return response.data;
  },
};

export default authService;
