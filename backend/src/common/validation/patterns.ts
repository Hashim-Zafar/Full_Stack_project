/** Shared validation rules used by several DTOs. */

/** Staff ids from the website's catalogue, e.g. "isla", or "any". */
export const PROFESSIONAL_ID_PATTERN = /^[a-z0-9-]{1,50}$/;

/** "YYYY-MM-DD" */
export const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Service ids from the website's catalogue, e.g. "manicures-classic-manicure". */
export const SERVICE_ID_PATTERN = /^[a-z0-9-]{1,80}$/;
