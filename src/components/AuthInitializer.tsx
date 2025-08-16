import { useEffect } from "react";
import { useAuthStore } from "../stores/authStore";

export default function AuthInitializer() {
  const { initialize, isHydrated } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  // Este componente no renderiza nada, solo inicializa el estado
  return null;
}
