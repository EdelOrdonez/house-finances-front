import { create } from "zustand";
import type {
  DashboardData,
  DashboardSummary,
  RecentExpense,
} from "../types/auth";

interface DashboardState {
  data: DashboardData | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

interface DashboardActions {
  setData: (data: DashboardData) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearData: () => void;
  updateLastUpdated: () => void;
}

export const useDashboardStore = create<DashboardState & DashboardActions>(
  (set) => ({
    data: null,
    isLoading: false,
    error: null,
    lastUpdated: null,

    setData: (data: DashboardData) =>
      set({ data, error: null, lastUpdated: new Date() }),

    setLoading: (loading: boolean) => set({ isLoading: loading }),

    setError: (error: string | null) => set({ error }),

    clearData: () => set({ data: null, error: null, lastUpdated: null }),

    updateLastUpdated: () => set({ lastUpdated: new Date() }),
  })
);
