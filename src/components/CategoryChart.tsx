import type { ExpenseCategory } from "../types/auth";

interface CategoryChartProps {
  data: Record<string, number | string>; // Cambio: ahora acepta strings también
  title: string;
}

export default function CategoryChart({ data, title }: CategoryChartProps) {
  // Convertir el objeto de categorías a array para el gráfico
  const chartData = Object.entries(data || {}).map(([category, amount]) => ({
    category,
    amount: typeof amount === "string" ? parseFloat(amount) : amount,
  }));

  if (!chartData || chartData.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No hay datos de categorías disponibles</p>
      </div>
    );
  }

  // Ordenar por monto descendente
  const sortedData = chartData.sort((a, b) => b.amount - a.amount);

  // Calcular el total para los porcentajes
  const total = sortedData.reduce((sum, item) => sum + item.amount, 0);

  // Generar colores dinámicos usando HSL
  const generateColor = (index: number, total: number) => {
    const hue = (index * 137.5) % 360; // Número áureo para distribución de colores
    const saturation = 60 + (index % 20); // 60-80%
    const lightness = 45 + (index % 15); // 45-60%
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };

  return (
    <div className="space-y-4">
      {/* Gráfico de barras */}
      <div className="space-y-3">
        {sortedData.map((item, index) => {
          const percentage = total > 0 ? (item.amount / total) * 100 : 0;
          const color = generateColor(index, sortedData.length);

          return (
            <div key={item.category} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700 capitalize">
                  {item.category}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-900">
                    ${item.amount.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({percentage.toFixed(1)}%)
                  </span>
                </div>
              </div>

              {/* Barra de progreso */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Resumen */}
      <div className="pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Total</span>
          <span className="text-lg font-bold text-gray-900">
            ${total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
