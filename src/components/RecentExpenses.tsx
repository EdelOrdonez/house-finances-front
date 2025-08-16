import { useFinancialStore } from "../stores/financialStore";

export default function RecentExpenses() {
  const { dashboardData } = useFinancialStore();

  // Verificar si hay datos válidos
  if (!dashboardData || !dashboardData.recent_expenses) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Gastos Recientes
        </h3>
        <p className="text-gray-500 text-center py-8">
          No hay gastos recientes disponibles
        </p>
      </div>
    );
  }

  const recentExpenses = dashboardData.recent_expenses;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Gastos Recientes
      </h3>

      {recentExpenses.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No hay gastos recientes
        </p>
      ) : (
        <div className="space-y-3">
          {recentExpenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-medium">
                    {expense.category_with_emoji ||
                      expense.category?.charAt(0)?.toUpperCase() ||
                      "G"}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {expense.description}
                  </p>
                  <p className="text-sm text-gray-500">
                    {expense.category} •{" "}
                    {new Date(expense.date).toLocaleDateString("es-ES")}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  {expense.formatted_amount ||
                    `$${expense.amount.toLocaleString()}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
