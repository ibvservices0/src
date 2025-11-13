import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user?: {
    isTwoFaEnabled?: boolean;
    // añade aquí otros campos si tu user tiene más
  };
}

@Injectable()
export class TwoFaGuard implements CanActivate {
  constructor(private cfg: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const twoFaGlobal =
      this.cfg.get<string>('TWO_FA_ENABLED', 'true') === 'true';
    if (!twoFaGlobal) return true;

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>(); // <- tipado
    const user = request.user;
    if (!user) return false;

    return user.isTwoFaEnabled ?? false;
  }
}
