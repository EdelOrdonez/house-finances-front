import { create } from "zustand";
import { apiService } from "../services/api";
import type {
  User,
  LoginCredentials,
  RegisterData,
  DeviseAuthResponse,
} from "../types/auth";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isHydrated: boolean;

  // Actions
  login: (user: User, token: string) => void;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setHydrated: (hydrated: boolean) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  isHydrated: false,

  initialize: () => {
    if (typeof window !== "undefined") {
      const token = window.localStorage.getItem("authToken");
      if (token) {
        set({ token, isAuthenticated: true, isHydrated: true });
      } else {
        set({ isHydrated: true });
      }
    }
  },

  login: (user: User, token: string) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("authToken", token);
    }
    set({ user, token, isAuthenticated: true });
  },

  register: async (data: RegisterData) => {
    set({ isLoading: true });
    try {
      const response: DeviseAuthResponse = await apiService.register(data);

      // Extraer user y token de la respuesta de Devise
      let user: User | null = null;
      let token: string | null = null;

      if (response.user) {
        user = response.user;
      } else if (response.data?.user) {
        user = response.data.user;
      }

      if (response.token) {
        token = response.token;
      } else if (response.data?.token) {
        token = response.data.token;
      }

      if (user && token) {
        if (typeof window !== "undefined") {
          window.localStorage.setItem("authToken", token);
        }
        set({ user, token, isAuthenticated: true, isLoading: false });
      } else {
        throw new Error("Respuesta de registro incompleta");
      }
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("authToken");
    }
    set({ user: null, token: null, isAuthenticated: false });
  },

  setLoading: (loading: boolean) => set({ isLoading }),
  setHydrated: (hydrated: boolean) => set({ isHydrated }),
}));
