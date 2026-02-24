// services/api.ts
// ------------------------------------------------------
// Centralized API client for WorkOrderHub frontend.
// Handles:
//   - API key injection
//   - requestId extraction
//   - standardized success/error parsing
//   - typed responses
// ------------------------------------------------------

interface ApiSuccess<T> {
  requestId: string;
  success: true;
  data: T;
}

interface ApiError {
  requestId: string;
  success: false;
  error: {
    code: string;
    message: string;
    details?: any[];
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

const API_BASE = process.env.NEXT_PUBLIC_API_BASE!;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY!;

// Generic request wrapper
export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      ...(options.headers || {})
    }
  });

  const json = await response.json();
  return json as ApiResponse<T>;
}

// Convenience wrappers
export const api = {
  get: <T>(path: string) => apiRequest<T>(path),
  post: <T>(path: string, body: any) =>
    apiRequest<T>(path, { method: "POST", body: JSON.stringify(body) }),
  put: <T>(path: string, body: any) =>
    apiRequest<T>(path, { method: "PUT", body: JSON.stringify(body) }),
  patch: <T>(path: string, body: any) =>
    apiRequest<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
  delete: <T>(path: string) =>
    apiRequest<T>(path, { method: "DELETE" })
};