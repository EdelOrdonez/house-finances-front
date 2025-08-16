import { useEffect, useState } from "react";
import { useAuthStore } from "../stores/authStore";
import { apiService } from "../services/api";

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function ProtectedRoute({
  children,
  redirectTo = "/login",
}: ProtectedRouteProps) {
  const { user, token, isAuthenticated, isHydrated } = useAuthStore();
  const [isClient, setIsClient] = useState(false);

  // Ensure we're on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Don't render anything until we're on the client and hydrated
  if (!isClient || !isHydrated) {
    console.log("ProtectedRoute: Waiting for hydration", {
      isClient,
      isHydrated,
    });
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading authentication...</p>
        </div>
      </div>
    );
  }

  console.log("ProtectedRoute: Checking auth state", {
    user,
    token,
    isAuthenticated,
    isHydrated,
  });

  // Simple check: if we have token and user data, allow access
  if (!token || !isAuthenticated || !user) {
    console.log("ProtectedRoute: Access denied, redirecting to", redirectTo);
    // Use setTimeout to avoid navigation during render
    if (typeof window !== "undefined") {
      setTimeout(() => {
        window.location.href = redirectTo;
      }, 0);
    }
    return null;
  }

  console.log("ProtectedRoute: Access granted, rendering children");
  // User is authenticated, render children
  return <>{children}</>;
}
