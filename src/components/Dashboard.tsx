import { useEffect, useState } from "react";
import { useFinancialStore } from "../stores/financialStore";
import { useAuthStore } from "../stores/authStore";
import DashboardMetrics from "./DashboardMetrics";
import CategoryChart from "./CategoryChart";
import RecentExpenses from "./RecentExpenses";

export default function Dashboard() {
  const {
    dashboardData,
    isLoadingDashboard,
    fetchDashboard,
    fetchFinancialGroups,
  } = useFinancialStore();

  const { isHydrated, isAuthenticated } = useAuthStore();
  const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false);

  useEffect(() => {
    if (isHydrated && isAuthenticated && !hasAttemptedFetch) {
      setHasAttemptedFetch(true);
      fetchDashboard();
      fetchFinancialGroups();
    }
  }, [
    fetchDashboard,
    fetchFinancialGroups,
    isHydrated,
    isAuthenticated,
    hasAttemptedFetch,
  ]);

  // Solo mostrar loading inicial mientras se hidrata
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Inicializando...</p>
        </div>
      </div>
    );
  }

  // Redirigir si no está autenticado
  if (!isAuthenticated) {
    if (typeof window !== "undefined") {
      window.location.replace("/login");
    }
    return null;
  }

  // Función para verificar si los datos tienen la estructura esperada según la API real
  const hasValidData = (data: any) => {
    return (
      data &&
      data.user &&
      data.summary &&
      Array.isArray(data.recent_expenses) &&
      (typeof data.summary.total_expenses === "number" ||
        typeof data.summary.total_expenses === "string") &&
      (typeof data.summary.total_count === "number" ||
        typeof data.summary.total_count === "string") &&
      (typeof data.summary.this_month === "number" ||
        typeof data.summary.this_month === "string") &&
      data.summary.by_category &&
      typeof data.summary.by_category === "object"
    );
  };

  // Renderizar el dashboard principal
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard Financiero
          </h1>
          <p className="mt-2 text-gray-600">
            Resumen completo de tus finanzas personales
          </p>
        </div>

        {/* Loading State */}
        {isLoadingDashboard && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Cargando dashboard...</p>
          </div>
        )}

        {/* Dashboard Content */}
        {!isLoadingDashboard &&
          dashboardData &&
          hasValidData(dashboardData) && (
            <>
              {/* Metrics Cards */}
              <DashboardMetrics
                personalBalance={0} // No disponible en la API actual
                totalExpenses={Number(dashboardData.summary.total_expenses)}
                totalIncome={0} // No disponible en la API actual
                totalObligations={0} // No disponible en la API actual
                groupsCount={0} // No disponible en la API actual
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                {/* Personal Finances Chart */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Gastos por Categoría
                  </h3>
                  <CategoryChart
                    data={dashboardData.summary.by_category}
                    title="Gastos por Categoría"
                  />
                </div>

                {/* Summary Information */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Resumen Financiero
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="text-blue-800 font-medium">
                        Total de Gastos
                      </span>
                      <span className="text-blue-900 font-bold text-lg">
                        $
                        {Number(
                          dashboardData.summary.total_expenses
                        ).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="text-green-800 font-medium">
                        Gastos del Mes
                      </span>
                      <span className="text-green-900 font-bold text-lg">
                        $
                        {Number(
                          dashboardData.summary.this_month
                        ).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="text-purple-800 font-medium">
                        Total de Transacciones
                      </span>
                      <span className="text-purple-900 font-bold text-lg">
                        {Number(dashboardData.summary.total_count)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Expenses */}
              <div className="mt-8">
                <RecentExpenses />
              </div>
            </>
          )}

        {/* No Data State or Invalid Data */}
        {!isLoadingDashboard &&
          (!dashboardData || !hasValidData(dashboardData)) && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg
                  className="mx-auto h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {!dashboardData
                  ? "No hay datos disponibles"
                  : "Estructura de datos inválida"}
              </h3>
              <p className="text-gray-500 mb-4">
                {!dashboardData
                  ? "No se pudieron cargar los datos del dashboard."
                  : "Los datos recibidos no tienen la estructura esperada."}
              </p>
              {dashboardData && (
                <div className="mb-4 p-4 bg-gray-100 rounded text-left text-xs">
                  <strong>Datos recibidos:</strong>
                  <pre className="mt-2 overflow-auto">
                    {JSON.stringify(dashboardData, null, 2)}
                  </pre>
                </div>
              )}
              <button
                onClick={() => {
                  fetchDashboard();
                  fetchFinancialGroups();
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Reintentar
              </button>
            </div>
          )}
      </div>
    </div>
  );
}
