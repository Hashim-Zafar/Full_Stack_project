import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { Env } from '../../config/env.validation';
import type { AuthUser } from '../../common/interfaces/auth-user.interface';

/**
 * Verifies Supabase access tokens (issued when a customer signs in with Google
 * on the website) and turns them into our AuthUser shape.
 */
@Injectable()
export class SupabaseAuthService {
  private readonly supabase: SupabaseClient;

  constructor(config: ConfigService<Env, true>) {
    this.supabase = createClient(
      config.get('SUPABASE_URL', { infer: true }),
      config.get('SUPABASE_ANON_KEY', { infer: true }),
      {
        auth: { persistSession: false, autoRefreshToken: false },
      },
    );
  }

  /** Returns the user for a valid token, or null when the token is missing, expired or forged. */
  async verifyAccessToken(accessToken: string): Promise<AuthUser | null> {
    const { data, error } = await this.supabase.auth.getUser(accessToken);
    if (error || !data.user?.email) return null;
    return this.toAuthUser(data.user);
  }

  private toAuthUser(user: User): AuthUser {
    const metadata = user.user_metadata ?? {};
    const email = user.email ?? '';
    const name = (metadata.full_name as string | undefined) ?? (metadata.name as string | undefined) ?? email;

    return { id: user.id, email, name };
  }
}
