import { apiClient } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type { AuthResponse, SignupCredentials } from "../types/auth.types";

export const authService = {
  signup: async (credentials: SignupCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      ENDPOINTS.AUTH.REGISTER,
      credentials,
    );
    return response.data;
  },
  verifyToken: async (): Promise<boolean> => {
    try {
      const response = await apiClient.get<{
        success: boolean;
        valid?: boolean;
      }>(ENDPOINTS.AUTH.VERIFY);
      return response.data?.valid ?? false;
    } catch {
      return false;
    }
  },
  login: async (credentials: {
    email: string;
    password: string;
  }): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      ENDPOINTS.AUTH.LOGIN,
      credentials,
    );

    return response.data;
  },
};
