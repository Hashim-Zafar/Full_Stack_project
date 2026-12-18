import { Global, Inject, Module, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres, { type Sql } from 'postgres';
import type { Env } from '../config/env.validation';
import { DRIZZLE, PG_CONNECTION } from './database.constants';
import * as schema from './schema';

/**
 * Provides one shared Drizzle client for the whole app.
 * `prepare: false` keeps it compatible with Supabase's transaction pooler (port 6543).
 */
@Global()
@Module({
  providers: [
    {
      provide: PG_CONNECTION,
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) =>
        postgres(config.get('DATABASE_URL', { infer: true }), { prepare: false, max: 10 }),
    },
    {
      provide: DRIZZLE,
      inject: [PG_CONNECTION],
      useFactory: (connection: Sql) => drizzle(connection, { schema }),
    },
  ],
  exports: [DRIZZLE],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(PG_CONNECTION) private readonly connection: Sql) {}

  async onApplicationShutdown(): Promise<void> {
    await this.connection.end({ timeout: 5 });
  }
}
