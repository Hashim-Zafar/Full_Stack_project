/** Injection token for the Drizzle client. */
export const DRIZZLE = Symbol('DRIZZLE');

/** Injection token for the raw postgres-js connection (closed on shutdown). */
export const PG_CONNECTION = Symbol('PG_CONNECTION');
