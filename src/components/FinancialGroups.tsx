import { useEffect, useState } from "react";
import { useFinancialStore } from "../stores/financialStore";
import { useAuthStore } from "../stores/authStore";

export default function FinancialGroups() {
  const { financialGroups, isLoadingGroups, fetchFinancialGroups } =
    useFinancialStore();

  const { isHydrated, isAuthenticated } = useAuthStore();
  const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false);

  useEffect(() => {
    if (isHydrated && isAuthenticated && !hasAttemptedFetch) {
      setHasAttemptedFetch(true);
      fetchFinancialGroups();
    }
  }, [fetchFinancialGroups, isHydrated, isAuthenticated, hasAttemptedFetch]);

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

  // Función para verificar si los datos tienen la estructura esperada
  const hasValidData = (data: any) => {
    return (
      data &&
      Array.isArray(data) &&
      data.length > 0 &&
      data.every(
        (group) =>
          group.id &&
          group.name &&
          group.description &&
          group.strategy &&
          typeof group.users_count === "number" &&
          (typeof group.total_income === "number" ||
            typeof group.total_income === "string") &&
          (typeof group.total_expenses === "number" ||
            typeof group.total_expenses === "string") &&
          (typeof group.user_balance === "number" ||
            typeof group.user_balance === "string") &&
          (typeof group.user_contribution_percentage === "number" ||
            typeof group.user_contribution_percentage === "string")
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Mis Grupos Financieros
          </h1>
          <p className="mt-2 text-gray-600">
            Gestiona tus grupos de gastos compartidos
          </p>
        </div>

        {/* Create New Group Link */}
        <div className="mb-6">
          <a
            href="/create-group"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Crear Nuevo Grupo
          </a>
        </div>

        {/* Loading State */}
        {isLoadingGroups && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Cargando grupos...</p>
          </div>
        )}

        {/* Groups Content */}
        {!isLoadingGroups &&
          financialGroups &&
          hasValidData(financialGroups) && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {financialGroups.map((group) => (
                <div
                  key={group.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Group Header */}
                  <div className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600">
                    <h3 className="text-lg font-semibold text-white">
                      {group.name}
                    </h3>
                    <p className="text-blue-100 text-sm mt-1">
                      {group.description}
                    </p>
                  </div>

                  {/* Group Details */}
                  <div className="p-6 space-y-4">
                    {/* Strategy */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Estrategia
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {group.strategy.name}
                      </span>
                    </div>

                    {/* Users Count */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Miembros
                      </span>
                      <span className="text-sm font-semibold text-gray-900">
                        {group.users_count} usuarios
                      </span>
                    </div>

                    {/* Total Income */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Ingreso Total del Grupo
                      </span>
                      <span className="text-sm font-semibold text-green-600">
                        ${Number(group.total_income).toLocaleString()}
                      </span>
                    </div>

                    {/* Total Expenses */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Gastos Totales
                      </span>
                      <span className="text-sm font-semibold text-red-600">
                        ${Number(group.total_expenses).toLocaleString()}
                      </span>
                    </div>

                    {/* My Balance */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Mi Balance
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          Number(group.user_balance) >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        ${Number(group.user_balance).toLocaleString()}
                      </span>
                    </div>

                    {/* My Contribution Percentage */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Mi Contribución
                      </span>
                      <span className="text-sm font-semibold text-blue-600">
                        {Number(group.user_contribution_percentage).toFixed(2)}%
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors duration-200">
                          Ver Detalles
                        </button>
                        <button className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors duration-200">
                          Salir
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        {/* No Groups State */}
        {!isLoadingGroups &&
          (!financialGroups || !hasValidData(financialGroups)) && (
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
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {!financialGroups
                  ? "No hay grupos disponibles"
                  : "Estructura de datos inválida"}
              </h3>
              <p className="text-gray-500 mb-4">
                {!financialGroups
                  ? "No se pudieron cargar los grupos financieros."
                  : "Los datos recibidos no tienen la estructura esperada."}
              </p>
              {financialGroups && (
                <div className="mb-4 p-4 bg-gray-100 rounded text-left text-xs">
                  <strong>Datos recibidos:</strong>
                  <pre className="mt-2 overflow-auto">
                    {JSON.stringify(financialGroups, null, 2)}
                  </pre>
                </div>
              )}
              <button
                onClick={() => fetchFinancialGroups()}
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
