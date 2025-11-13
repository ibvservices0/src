import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../../domain/jwt-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    const jwtSecret = configService.getOrThrow<string>('JWT_SECRET');

    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        // Prioridad 1: Extraer desde cookie (más seguro)
        (req: Request) => JwtStrategy.extractJWTFromCookie(req),
        // Prioridad 2: Extraer desde Authorization header (compatibilidad)
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ]),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  /**
   * Extrae el JWT desde las cookies HTTP-only
   */
  private static extractJWTFromCookie(req: Request): string | null {
    const cookies = req.cookies as Record<string, string> | undefined;
    if (cookies && typeof cookies.access_token === 'string') {
      return cookies.access_token;
    }
    return null;
  }

  validate(payload: JwtPayload) {
    return { userId: payload.sub, email: payload.email, roles: payload.roles };
  }
}
