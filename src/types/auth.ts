export interface User {
  id: number;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  password_confirmation: string;
  name: string;
}

// Respuesta de Devise
export interface DeviseAuthResponse {
  status: string;
  message: string;
  data?: {
    user: User;
    token?: string;
  };
  user?: User;
  token?: string;
}

// Respuesta de autenticación genérica
export interface AuthResponse {
  status: string;
  data: {
    user: User;
    token: string;
  };
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Dashboard types
export interface ExpenseCategory {
  [key: string]: string;
}

export interface RecentExpense {
  id: number;
  description: string;
  amount: string;
  category: string;
  date: string;
  formatted_amount: string;
  category_with_emoji: string;
}

export interface DashboardSummary {
  total_expenses: string;
  total_count: number;
  this_month: string;
  by_category: ExpenseCategory;
}

export interface DashboardData {
  user: User;
  summary: DashboardSummary;
  recent_expenses: RecentExpense[];
}

export interface DashboardResponse {
  status: string;
  data: DashboardData;
}
