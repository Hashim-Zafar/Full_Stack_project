import { z } from 'zod';

/**
 * Every environment variable the API needs, validated once at boot.
 * If something is missing the app refuses to start with a clear message.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),

  /** Supabase Postgres connection string used by Drizzle at runtime. */
  DATABASE_URL: z.string().url(),

  /** Supabase project URL + anon key, used only to verify users' access tokens. */
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),

  /** Comma-separated list of origins allowed to call the API (the Next.js site). */
  CORS_ORIGINS: z.string().min(1),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): Env {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const issues = result.error.issues.map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`).join('\n');
    throw new Error(`Invalid environment variables:\n${issues}`);
  }

  return result.data;
}
