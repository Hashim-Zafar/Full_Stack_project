/** Postgres error code raised when an EXCLUDE constraint is violated (overlapping booking). */
const EXCLUSION_VIOLATION = '23P01';

/** Drizzle may wrap the driver error in `cause`, so check both levels. */
export function isExclusionViolation(error: unknown): boolean {
  return getPostgresCode(error) === EXCLUSION_VIOLATION;
}

function getPostgresCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const { code, cause } = error as { code?: unknown; cause?: unknown };
  if (typeof code === 'string') return code;
  return cause ? getPostgresCode(cause) : undefined;
}
