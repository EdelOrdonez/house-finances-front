import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, AuthState } from "../types/auth";
import { useDashboardStore } from "./dashboardStore";

interface AuthStore extends AuthState {
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      isHydrated: false,

      login: (user: User, token: string) => {
        console.log("AuthStore: Login called with", { user, token });

        // Update state synchronously
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
          isHydrated: true,
        });

        // Verify state was updated
        const currentState = get();
        console.log("AuthStore: State updated, current state:", {
          user: currentState.user,
          token: currentState.token,
          isAuthenticated: currentState.isAuthenticated,
          isHydrated: currentState.isHydrated,
        });
      },

      logout: () => {
        console.log("AuthStore: Logout called");

        // Clear dashboard data when logging out
        useDashboardStore.getState().clearData();

        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          isHydrated: true,
        });

        console.log("AuthStore: Logout completed");
      },

      setLoading: (loading: boolean) => set({ isLoading: loading }),

      setHydrated: (hydrated: boolean) => set({ isHydrated: hydrated }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      // Ensure state is hydrated before use
      onRehydrateStorage: () => (state) => {
        console.log("AuthStore: State rehydrated", state);
        // Mark as hydrated when rehydration is complete
        if (state) {
          state.setHydrated(true);
        }
      },
    }
  )
);
