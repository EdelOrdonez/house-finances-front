import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
  DashboardResponse,
} from "../types/auth";

import { APP_CONFIG, API_ENDPOINTS } from "../config/constants";

const API_BASE_URL = APP_CONFIG.API_BASE_URL;

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("API: Request failed", errorData);
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return response.json();
  }

  private getAuthHeaders(token: string) {
    return {
      Authorization: `Bearer ${token}`,
    };
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return this.request<AuthResponse>(API_ENDPOINTS.LOGIN, {
      method: "POST",
      body: JSON.stringify({
        user: {
          email: credentials.email,
          password: credentials.password,
        },
      }),
    });
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    return this.request<AuthResponse>(API_ENDPOINTS.REGISTER, {
      method: "POST",
      body: JSON.stringify({
        user: {
          email: credentials.email,
          password: credentials.password,
          password_confirmation: credentials.password_confirmation,
        },
      }),
    });
  }

  async logout(token: string): Promise<void> {
    await this.request(API_ENDPOINTS.LOGOUT, {
      method: "DELETE",
      headers: this.getAuthHeaders(token),
    });
  }

  async getProfile(token: string): Promise<{ user: User }> {
    return this.request<{ user: User }>(API_ENDPOINTS.PROFILE, {
      method: "GET",
      headers: this.getAuthHeaders(token),
    });
  }

  async getDashboard(token: string): Promise<DashboardResponse> {
    return this.request<DashboardResponse>(API_ENDPOINTS.DASHBOARD, {
      method: "GET",
      headers: this.getAuthHeaders(token),
    });
  }
}

export const apiService = new ApiService();
