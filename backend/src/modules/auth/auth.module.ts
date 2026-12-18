import { Global, Module } from '@nestjs/common';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { SupabaseAuthService } from './supabase-auth.service';

/** Global so any module can protect a route with @UseGuards(SupabaseAuthGuard). */
@Global()
@Module({
  providers: [SupabaseAuthService, SupabaseAuthGuard],
  exports: [SupabaseAuthService, SupabaseAuthGuard],
})
export class AuthModule {}
