import { useEffect } from "react";
import { useAuthStore } from "../stores/authStore";
import { useDashboardStore } from "../stores/dashboardStore";
import { apiService } from "../services/api";
import DashboardMetrics from "./DashboardMetrics";
import CategoryChart from "./CategoryChart";
import RecentExpenses from "./RecentExpenses";

export default function Dashboard() {
  const { token } = useAuthStore();
  const { data, isLoading, error, setData, setLoading, setError } =
    useDashboardStore();

  useEffect(() => {
    const loadDashboard = async () => {
      if (!token) return;

      try {
        setLoading(true);
        const response = await apiService.getDashboard(token);
        setData(response.data);
      } catch (error) {
        console.error("Failed to load dashboard:", error);
        setError(
          error instanceof Error ? error.message : "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [token, setData, setLoading, setError]);

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md max-w-md mx-auto">
          <p className="font-medium">Error loading dashboard</p>
          <p className="text-sm mt-1">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No dashboard data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Metrics Cards */}
      <DashboardMetrics summary={data.summary} />

      {/* Charts and Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Chart */}
        <CategoryChart categories={data.summary.by_category} />

        {/* Recent Expenses */}
        <div className="lg:col-span-2">
          <RecentExpenses expenses={data.recent_expenses} />
        </div>
      </div>
    </div>
  );
}
