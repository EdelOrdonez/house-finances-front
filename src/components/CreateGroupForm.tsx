import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useFinancialStore } from "../stores/financialStore";
import { useAuthStore } from "../stores/authStore";
import type { CreateGroupData, Strategy } from "../types/financial";

const createGroupSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  description: z.string().optional(),
  strategy_id: z.number().min(1, "Debes seleccionar una estrategia"),
});

export default function CreateGroupForm() {
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const { createFinancialGroup, fetchStrategies } = useFinancialStore();
  const { isHydrated, isAuthenticated } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateGroupData>({
    resolver: zodResolver(createGroupSchema),
  });

  useEffect(() => {
    // Solo hacer fetch si estamos hidratados y autenticados
    if (isHydrated && isAuthenticated) {
      const loadStrategies = async () => {
        try {
          const response = await fetchStrategies();
          setStrategies(response.data);
        } catch (error) {
          console.error("Error loading strategies:", error);
        }
      };
      loadStrategies();
    }
  }, [fetchStrategies, isHydrated, isAuthenticated]);

  const onSubmit = async (data: CreateGroupData) => {
    try {
      setIsLoading(true);
      setError("");

      await createFinancialGroup(data);

      // Redirect to groups page
      window.location.replace("/groups");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear el grupo");
    } finally {
      setIsLoading(false);
    }
  };

  // Mostrar loading mientras se hidrata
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

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Crear Nuevo Grupo Financiero
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Organiza tus finanzas compartidas con familiares, roomies o amigos
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Nombre del Grupo
            </label>
            <input
              {...register("name")}
              type="text"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ej: Roomies CDMX, Familia García"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700"
            >
              Descripción (opcional)
            </label>
            <textarea
              {...register("description")}
              rows={3}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Describe el propósito del grupo..."
            />
          </div>

          <div>
            <label
              htmlFor="strategy_id"
              className="block text-sm font-medium text-gray-700"
            >
              Estrategia de División
            </label>
            <select
              {...register("strategy_id", { valueAsNumber: true })}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Selecciona una estrategia</option>
              {strategies.map((strategy) => (
                <option key={strategy.id} value={strategy.id}>
                  {strategy.name}
                  {strategy.description && ` - ${strategy.description}`}
                </option>
              ))}
            </select>
            {errors.strategy_id && (
              <p className="mt-1 text-sm text-red-600">
                {errors.strategy_id.message}
              </p>
            )}
          </div>

          {/* Strategy Information */}
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <h4 className="text-sm font-medium text-blue-800 mb-2">
              ¿Cómo funcionan las estrategias?
            </h4>
            <div className="text-sm text-blue-700 space-y-2">
              <div>
                <strong>Proportional:</strong> Los gastos se dividen según el
                porcentaje de ingreso de cada persona.
              </div>
              <div>
                <strong>Equal:</strong> Los gastos se dividen equitativamente
                entre todos los miembros.
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={() => window.location.replace("/groups")}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 border border-transparent rounded-md text-sm font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 border border-transparent rounded-md text-sm font-medium disabled:opacity-50"
            >
              {isLoading ? "Creando..." : "Crear Grupo"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
