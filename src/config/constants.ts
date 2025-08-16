export const APP_CONFIG = {
  API_BASE_URL: import.meta.env.PUBLIC_API_URL || "http://localhost:3000",
  APP_NAME: "House Finances",
  CURRENCY: "USD",
  DATE_FORMAT: "en-US",
} as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
} as const;

export const API_ENDPOINTS = {
  LOGIN: "/users/sign_in",
  REGISTER: "/users",
  LOGOUT: "/users/sign_out",
  PROFILE: "/api/v1/profile",
  DASHBOARD: "/api/v1/dashboard",
} as const;
