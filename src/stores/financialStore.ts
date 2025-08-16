import { create } from "zustand";
import { apiService } from "../services/api";
import type {
  DashboardData,
  FinancialGroup,
  Strategy,
  CreateGroupData,
  AddUserData,
  CreateExpenseData,
  SharedExpense,
} from "../types/financial";

interface FinancialState {
  // Dashboard data
  dashboardData: DashboardData | null;
  isLoadingDashboard: boolean;

  // Financial groups
  financialGroups: FinancialGroup[];
  currentGroup: FinancialGroup | null;
  isLoadingGroups: boolean;

  // Strategies
  strategies: Strategy[];
  isLoadingStrategies: boolean;

  // Expenses
  groupExpenses: SharedExpense[];
  isLoadingExpenses: boolean;

  // Actions
  fetchDashboard: () => Promise<void>;
  fetchFinancialGroups: () => Promise<void>;
  fetchStrategies: () => Promise<void>;
  createFinancialGroup: (data: CreateGroupData) => Promise<FinancialGroup>;
  updateFinancialGroup: (
    id: number,
    data: Partial<CreateGroupData>
  ) => Promise<FinancialGroup>;
  deleteFinancialGroup: (id: number) => Promise<void>;
  addUserToGroup: (groupId: number, data: AddUserData) => Promise<void>;
  removeUserFromGroup: (groupId: number, userId: number) => Promise<void>;
  fetchGroupDetails: (id: number) => Promise<void>;
  fetchGroupExpenses: (groupId: number) => Promise<void>;
  createExpense: (data: CreateExpenseData) => Promise<SharedExpense>;

  // Reset state
  reset: () => void;
}

export const useFinancialStore = create<FinancialState>((set, get) => ({
  // Initial state
  dashboardData: null,
  isLoadingDashboard: false,
  financialGroups: [],
  currentGroup: null,
  isLoadingGroups: false,
  strategies: [],
  isLoadingStrategies: false,
  groupExpenses: [],
  isLoadingExpenses: false,

  // Actions
  fetchDashboard: async () => {
    set({ isLoadingDashboard: true });
    try {
      const response = await apiService.getDashboard();
      set({ dashboardData: response.data });
    } catch (error) {
      console.error("Error fetching dashboard:", error);
      set({ dashboardData: null });
    } finally {
      set({ isLoadingDashboard: false });
    }
  },

  fetchFinancialGroups: async () => {
    set({ isLoadingGroups: true });
    try {
      const response = await apiService.getFinancialGroups();
      // Extraer financial_groups del response.data según la estructura de la API
      set({ financialGroups: response.data.financial_groups || [] });
    } catch (error) {
      console.error("Error fetching financial groups:", error);
      set({ financialGroups: [] });
    } finally {
      set({ isLoadingGroups: false });
    }
  },

  fetchStrategies: async () => {
    set({ isLoadingStrategies: true });
    try {
      const response = await apiService.getStrategies();
      // Extraer strategies del response.data según la estructura de la API
      set({ strategies: response.data.strategies || [] });
    } catch (error) {
      console.error("Error fetching strategies:", error);
    } finally {
      set({ isLoadingStrategies: false });
    }
  },

  createFinancialGroup: async (data: CreateGroupData) => {
    try {
      const response = await apiService.createFinancialGroup(data);
      const newGroup = response.data.financial_group;

      set((state) => ({
        financialGroups: [...state.financialGroups, newGroup],
      }));

      return newGroup;
    } catch (error) {
      console.error("Error creating financial group:", error);
      throw error;
    }
  },

  updateFinancialGroup: async (id: number, data: Partial<CreateGroupData>) => {
    try {
      const response = await apiService.updateFinancialGroup(id, data);
      const updatedGroup = response.data.financial_group;

      set((state) => ({
        financialGroups: state.financialGroups.map((group) =>
          group.id === id ? updatedGroup : group
        ),
        currentGroup:
          state.currentGroup?.id === id ? updatedGroup : state.currentGroup,
      }));

      return updatedGroup;
    } catch (error) {
      console.error("Error updating financial group:", error);
      throw error;
    }
  },

  deleteFinancialGroup: async (id: number) => {
    try {
      await apiService.deleteFinancialGroup(id);

      set((state) => ({
        financialGroups: state.financialGroups.filter(
          (group) => group.id !== id
        ),
        currentGroup: state.currentGroup?.id === id ? null : state.currentGroup,
      }));
    } catch (error) {
      console.error("Error deleting financial group:", error);
      throw error;
    }
  },

  addUserToGroup: async (groupId: number, data: AddUserData) => {
    try {
      await apiService.addUserToGroup(groupId, data);
      // Refresh group details to get updated user list
      await get().fetchGroupDetails(groupId);
    } catch (error) {
      console.error("Error adding user to group:", error);
      throw error;
    }
  },

  removeUserFromGroup: async (groupId: number, userId: number) => {
    try {
      await apiService.removeUserFromGroup(groupId, userId);
      // Refresh group details to get updated user list
      await get().fetchGroupDetails(groupId);
    } catch (error) {
      console.error("Error removing user from group:", error);
      throw error;
    }
  },

  fetchGroupDetails: async (id: number) => {
    try {
      const response = await apiService.getFinancialGroup(id);
      set({ currentGroup: response.data.financial_group });
    } catch (error) {
      console.error("Error fetching group details:", error);
    }
  },

  fetchGroupExpenses: async (groupId: number) => {
    set({ isLoadingExpenses: true });
    try {
      const response = await apiService.getGroupExpenses(groupId);
      set({ groupExpenses: response.data });
    } catch (error) {
      console.error("Error fetching group expenses:", error);
    } finally {
      set({ isLoadingExpenses: false });
    }
  },

  createExpense: async (data: CreateExpenseData) => {
    try {
      const response = await apiService.createExpense(data);
      const newExpense = response.data.expense;

      // If it's a group expense, add it to the group expenses
      if (data.group_id) {
        set((state) => ({
          groupExpenses: [newExpense, ...state.groupExpenses],
        }));
      }

      // Refresh dashboard to update totals
      await get().fetchDashboard();

      return newExpense;
    } catch (error) {
      console.error("Error creating expense:", error);
      throw error;
    }
  },

  reset: () => {
    set({
      dashboardData: null,
      isLoadingDashboard: false,
      financialGroups: [],
      currentGroup: null,
      isLoadingGroups: false,
      strategies: [],
      isLoadingStrategies: false,
      groupExpenses: [],
      isLoadingExpenses: false,
    });
  },
}));
