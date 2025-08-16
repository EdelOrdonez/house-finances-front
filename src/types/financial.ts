export interface Strategy {
  id: number;
  name: string;
  description?: string;
}

export interface FinancialGroupUser {
  id: number;
  name: string;
  email: string;
  income: number;
  contribution_percentage: number;
  balance?: number;
}

export interface SharedExpense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
  created_by: number;
  created_by_name: string;
  is_personal: boolean;
  group_id?: number;
  group_name?: string;
  contributions?: ExpenseContribution[];
}

export interface ExpenseContribution {
  user_id: number;
  user_name: string;
  amount: number;
  percentage: number;
}

export interface FinancialGroup {
  id: number;
  name: string;
  description?: string;
  strategy: Strategy;
  users: FinancialGroupUser[];
  expenses: {
    total: number;
    recent: SharedExpense[];
  };
  created_at: string;
  updated_at: string;
}

export interface DashboardData {
  personal_finances: {
    total_expenses: number;
    total_income: number;
    balance: number;
    expenses_by_category: Record<string, number>;
  };
  shared_finances: {
    total_obligations: number;
    groups_count: number;
    active_groups: FinancialGroup[];
  };
  total_obligations: number;
}

export interface CreateGroupData {
  name: string;
  description?: string;
  strategy_id: number;
}

export interface AddUserData {
  email: string;
}

export interface CreateExpenseData {
  description: string;
  amount: number;
  category: string;
  date: string;
  is_personal: boolean;
  group_id?: number;
}
