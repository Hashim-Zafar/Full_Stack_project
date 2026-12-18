import { ENV } from "@/config/env";

/** Error thrown for any non-2xx API response; `message` is safe to show customers. */
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/**
 * Small fetch wrapper for the NestJS API.
 * @param {string} path e.g. "/bookings"
 * @param {{ method?: string, body?: unknown, accessToken?: string, query?: Record<string, string | number> }} options
 */
export async function apiRequest(path, { method = "GET", body, accessToken, query } = {}) {
  const url = new URL(`${ENV.apiUrl}${path}`);
  Object.entries(query ?? {}).forEach(([key, value]) => url.searchParams.set(key, String(value)));

  const headers = { "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(0, "We couldn’t reach the booking server. Please check your connection and try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, data?.message ?? "Something went wrong. Please try again.");
  }
  return data;
}
