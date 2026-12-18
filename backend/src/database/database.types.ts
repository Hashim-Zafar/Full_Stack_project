import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import type * as schema from './schema';

/** The typed Drizzle client injected into repositories. */
export type Database = PostgresJsDatabase<typeof schema>;

/** A transaction handle has the same query API as the client. */
export type DbExecutor = Pick<Database, 'select' | 'insert' | 'update' | 'delete' | 'execute'>;
