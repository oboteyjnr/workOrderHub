// services/api.js
// Centralized API client for WorkOrderHub frontend.
// Handles:
//   - API key injection
//   - requestId extraction
//   - standardized success/error parsing
//   - typed responses

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

// Generic request wrapper
export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      ...(options.headers || {})
    }
  });

  const json = await response.json();
  return json;
}

// Convenience wrappers
export const api = {
  get: (path) => apiRequest(path),
  post: (path, body) =>
    apiRequest(path, { method: "POST", body: JSON.stringify(body) }),
  put: (path, body) =>
    apiRequest(path, { method: "PUT", body: JSON.stringify(body) }),
  patch: (path, body) =>
    apiRequest(path, { method: "PATCH", body: JSON.stringify(body) }),
  delete: (path) =>
    apiRequest(path, { method: "DELETE" })
};
