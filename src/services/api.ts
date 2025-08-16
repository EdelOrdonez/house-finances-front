import type { LoginCredentials, RegisterData } from "../types/auth";
import type {
  DashboardData,
  FinancialGroup,
  Strategy,
  CreateGroupData,
  AddUserData,
  CreateExpenseData,
  SharedExpense,
} from "../types/financial";

const API_BASE_URL = import.meta.env.PUBLIC_API_URL || "http://localhost:3000";

class ApiService {
  private getAuthHeaders(): HeadersInit {
    let token: string | null = null;

    // Solo acceder a localStorage si estamos en el navegador
    if (typeof window !== "undefined") {
      token = window.localStorage.getItem("authToken");
    }

    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return response.json();
  }

  // Auth endpoints - Corregidos para usar Devise
  async login(credentials: LoginCredentials) {
    const url = `${API_BASE_URL}/users/sign_in`;
    const response = await fetch(url, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({
        user: {
          email: credentials.email,
          password: credentials.password,
        },
      }),
    });

    return this.handleResponse(response);
  }

  async register(data: RegisterData) {
    const url = `${API_BASE_URL}/users/sign_up`;
    const response = await fetch(url, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({
        user: {
          email: data.email,
          password: data.password,
          password_confirmation: data.password_confirmation,
          name: data.name,
        },
      }),
    });

    return this.handleResponse(response);
  }

  // Dashboard
  async getDashboard(): Promise<{ status: string; data: DashboardData }> {
    const url = `${API_BASE_URL}/api/v1/dashboard`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }

  // Financial Groups
  async getFinancialGroups(): Promise<{
    status: string;
    data: FinancialGroup[];
  }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }

  async getFinancialGroup(
    id: number
  ): Promise<{ status: string; data: { financial_group: FinancialGroup } }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups/${id}`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }

  async createFinancialGroup(
    data: CreateGroupData
  ): Promise<{ status: string; data: { financial_group: FinancialGroup } }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups`;
    const response = await fetch(url, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return this.handleResponse(response);
  }

  async updateFinancialGroup(
    id: number,
    data: Partial<CreateGroupData>
  ): Promise<{ status: string; data: { financial_group: FinancialGroup } }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups/${id}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return this.handleResponse(response);
  }

  async deleteFinancialGroup(
    id: number
  ): Promise<{ status: string; message: string }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups/${id}`;
    const response = await fetch(url, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }

  async addUserToGroup(
    groupId: number,
    data: AddUserData
  ): Promise<{ status: string; message: string }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups/${groupId}/add_user`;
    const response = await fetch(url, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return this.handleResponse(response);
  }

  async removeUserFromGroup(
    groupId: number,
    userId: number
  ): Promise<{ status: string; message: string }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups/${groupId}/remove_user`;
    const response = await fetch(url, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ user_id: userId }),
    });

    return this.handleResponse(response);
  }

  // Strategies
  async getStrategies(): Promise<{ status: string; data: Strategy[] }> {
    const url = `${API_BASE_URL}/api/v1/strategies`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }

  async getStrategy(id: number): Promise<{ status: string; data: Strategy }> {
    const url = `${API_BASE_URL}/api/v1/strategies/${id}`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }

  // Expenses
  async createExpense(
    data: CreateExpenseData
  ): Promise<{ status: string; data: { expense: SharedExpense } }> {
    const url = `${API_BASE_URL}/api/v1/expenses`;
    const response = await fetch(url, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    return this.handleResponse(response);
  }

  async getGroupExpenses(
    groupId: number
  ): Promise<{ status: string; data: SharedExpense[] }> {
    const url = `${API_BASE_URL}/api/v1/financial_groups/${groupId}/expenses`;
    const response = await fetch(url, {
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse(response);
  }
}

export const apiService = new ApiService();
