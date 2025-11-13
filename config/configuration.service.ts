import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  url?: string;
}

export interface JwtConfig {
  secret: string;
  expiresIn: string;
  refreshSecret: string;
  refreshExpiresIn: string;
}

export interface AppConfig {
  port: number;
  corsOrigin: string | string[];
  environment: string;
}

export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  from: string;
}

export interface TwoFactorConfig {
  appName: string;
  issuer: string;
}

export interface SwaggerConfig {
  title: string;
  version: string;
  description?: string;
  path: string;
}

@Injectable()
export class ConfigurationService {
  constructor(private configService: ConfigService) {}

  get database(): DatabaseConfig {
    return {
      host: this.configService.get('DB_HOST', 'localhost'),
      port: this.configService.get('DB_PORT', 5432),
      username: this.configService.get('DB_USERNAME', 'sentinel'),
      password: this.configService.get('DB_PASSWORD', 'sentinel'),
      database: this.configService.get('DB_DATABASE', 'sentinel'),
      url: this.configService.get('DATABASE_URL'),
    };
  }

  get jwt(): JwtConfig {
    return {
      secret: this.configService.get(
        'JWT_SECRET',
        'default-secret-change-in-production',
      ),
      expiresIn: this.configService.get('JWT_EXPIRES_IN', '15m'),
      refreshSecret: this.configService.get(
        'JWT_REFRESH_SECRET',
        'default-refresh-secret-change-in-production',
      ),
      refreshExpiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN', '7d'),
    };
  }

  get app(): AppConfig {
    const corsOrigins = this.configService.get<string>('CORS_ORIGINS');
    const corsOrigin = corsOrigins
      ? corsOrigins.split(',').map((origin: string) => origin.trim())
      : this.configService.get<string>('CORS_ORIGIN', 'http://localhost:4210');

    return {
      port: this.configService.get('PORT', 3000),
      corsOrigin,
      environment: this.configService.get('NODE_ENV', 'development'),
    };
  }

  get twoFactor(): TwoFactorConfig {
    return {
      appName: this.configService.get('TWO_FACTOR_APP_NAME', 'Sentinel IBV'),
      issuer: this.configService.get('TWO_FACTOR_ISSUER', 'Sentinel'),
    };
  }

  get swagger(): SwaggerConfig {
    return {
      title: this.configService.get('SWAGGER_TITLE', 'Sentinel API'),
      version: this.configService.get('SWAGGER_VERSION', '1.0'),
      description: this.configService.get(
        'SWAGGER_DESCRIPTION',
        'API para el sistema de gestión médica Sentinel IBV',
      ),
      path: this.configService.get('SWAGGER_PATH', 'docs'),
    };
  }

  get isDevelopment(): boolean {
    return this.app.environment === 'development';
  }

  get isProduction(): boolean {
    return this.app.environment === 'production';
  }
}
