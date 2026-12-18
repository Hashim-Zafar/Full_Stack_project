/**
 * Keeps the booking the customer was confirming while they sign in with Google.
 * The OAuth redirect reloads the page, so it is saved to localStorage.
 */
const STORAGE_KEY = "pendingBookingPayload";

export const pendingBookingStorage = {
  save(payload) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage can be unavailable (private mode); the booking then needs a retry after sign-in.
    }
  },

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing to clear.
    }
  },
};
