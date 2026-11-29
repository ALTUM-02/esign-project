import axios from "axios";

/** Backend origin, e.g. http://127.0.0.1:8000 (override with VITE_API_URL in .env) */
export const API_ORIGIN: string =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: `${API_ORIGIN}/api`,
});

/* Attach JWT token */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/* Expired / invalid token -> clear session and send to login */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url: string = error.config?.url ?? "";
    const isAuthCall = url.includes("/auth/");

    if (status === 401 && !isAuthCall) {
      localStorage.removeItem("token");
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");

      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    return Promise.reject(error);
  }
);

/** Turn a media path returned by Django into a full URL */
export const mediaUrl = (path?: string | null) => {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  return `${API_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
};

/** Pull a readable message out of a DRF error response */
export const apiErrorMessage = (
  error: unknown,
  fallback = "Something went wrong"
): string => {
  const data = (error as { response?: { data?: unknown } })?.response?.data;

  if (!data) {
    return (error as { response?: unknown })?.response
      ? fallback
      : "Can't reach the server. Is the backend running?";
  }

  if (typeof data === "string") return fallback;

  if (typeof data === "object") {
    const record = data as Record<string, unknown>;
    if (typeof record.detail === "string") return record.detail;
    if (typeof record.error === "string") return record.error;

    const first = Object.values(record)[0];
    if (Array.isArray(first) && first.length) return String(first[0]);
  }

  return fallback;
};

/** Field-level errors from DRF ({ field: ["msg"] }) */
export const apiFieldErrors = (error: unknown): Record<string, string> => {
  const data = (error as { response?: { data?: unknown } })?.response?.data;
  const result: Record<string, string> = {};

  if (data && typeof data === "object" && !Array.isArray(data)) {
    for (const [key, value] of Object.entries(data)) {
      if (Array.isArray(value) && value.length) result[key] = String(value[0]);
      else if (typeof value === "string") result[key] = value;
    }
  }

  return result;
};

export default api;
