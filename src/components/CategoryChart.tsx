import type { ExpenseCategory } from "../types/auth";

interface CategoryChartProps {
  categories: ExpenseCategory;
}

export default function CategoryChart({ categories }: CategoryChartProps) {
  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(parseFloat(amount));
  };

  const getCategoryColor = (index: number) => {
    const colors = [
      "bg-blue-500",
      "bg-green-500",
      "bg-yellow-500",
      "bg-red-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-gray-500",
    ];
    return colors[index % colors.length];
  };

  const sortedCategories = Object.entries(categories).sort(
    (a, b) => parseFloat(b[1]) - parseFloat(a[1])
  );

  const total = Object.values(categories).reduce(
    (sum, amount) => sum + parseFloat(amount),
    0
  );

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Expenses by Category
      </h3>

      <div className="space-y-4">
        {sortedCategories.map(([category, amount], index) => {
          const percentage = ((parseFloat(amount) / total) * 100).toFixed(1);
          const amountNum = parseFloat(amount);

          return (
            <div key={category} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-4 h-4 rounded-full ${getCategoryColor(index)}`}
                />
                <span className="text-sm font-medium text-gray-700">
                  {category}
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-500">
                  {formatCurrency(amount)}
                </div>
                <div className="text-sm text-gray-400">{percentage}%</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Total</span>
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(total.toString())}
          </span>
        </div>
      </div>
    </div>
  );
}
