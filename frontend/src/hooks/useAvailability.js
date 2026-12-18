"use client";

import { useEffect, useState } from "react";
import { fetchAvailability } from "@/lib/api/availability";

/**
 * Loads free slots from the API whenever professional, date or duration change.
 * Keeps the previous result on screen while a new one loads.
 */
export function useAvailability({ professionalId, dateKey, durationMinutes }) {
  const requestKey = `${professionalId}|${dateKey}|${durationMinutes}`;
  const isReady = Boolean(professionalId && dateKey && durationMinutes > 0);
  const [result, setResult] = useState({ key: null, windows: null, error: null });

  useEffect(() => {
    if (!isReady) return undefined;
    let isCancelled = false;

    fetchAvailability({ professionalId, dateKey, durationMinutes })
      .then((data) => !isCancelled && setResult({ key: requestKey, windows: data.windows, error: null }))
      .catch(
        (error) => !isCancelled && setResult((previous) => ({ ...previous, key: requestKey, error: error.message })),
      );

    return () => {
      isCancelled = true;
    };
  }, [isReady, professionalId, dateKey, durationMinutes, requestKey]);

  return {
    windows: result.windows,
    error: result.key === requestKey ? result.error : null,
    isLoading: isReady && result.key !== requestKey,
  };
}
