import { apiRequest } from "./client";

/**
 * Free slots grouped into Morning / Noon / Evening.
 * @returns {Promise<{ date: string, professionalId: string, windows: { key: string, title: string, intervals: [number, number][], slots: string[] }[] }>}
 */
export function fetchAvailability({ professionalId, dateKey, durationMinutes }) {
  return apiRequest("/availability", {
    query: { professionalId, date: dateKey, duration: durationMinutes },
  });
}
