import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { SupabaseAuthService } from '../../modules/auth/supabase-auth.service';
import type { AuthUser } from '../interfaces/auth-user.interface';

export type AuthenticatedRequest = Request & { user: AuthUser };

/** Allows the request only with a valid "Authorization: Bearer <supabase access token>" header. */
@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private readonly authService: SupabaseAuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractBearerToken(request);

    if (!token) throw new UnauthorizedException('Please sign in to continue.');

    const user = await this.authService.verifyAccessToken(token);
    if (!user) throw new UnauthorizedException('Your session has expired. Please sign in again.');

    request.user = user;
    return true;
  }

  private extractBearerToken(request: Request): string | null {
    const [scheme, token] = request.headers.authorization?.split(' ') ?? [];
    return scheme === 'Bearer' && token ? token : null;
  }
}
