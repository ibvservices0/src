import { join } from 'path';
import { DataSourceOptions } from 'typeorm';
import { ConfigurationService } from '../../config/configuration.service';

/**
 * Crea la configuración de TypeORM usando ConfigurationService
 * Esta función centraliza la configuración para uso en:
 * - database.module.ts (aplicación principal)
 * - seeds/seed.ts (población de datos)
 * - migrations (configuración de migraciones)
 */
export function createTypeOrmConfig(
  configService: ConfigurationService,
): DataSourceOptions {
  const dbConfig = configService.database;

  return {
    type: 'postgres',
    url:
      dbConfig.url ||
      `postgres://${dbConfig.username}:${dbConfig.password}@${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`,
    ssl: configService.isProduction ? { rejectUnauthorized: false } : false,
    entities: [join(__dirname, '..', '..', '**', '*.orm-entity.{ts,js}')],
    migrations: [join(__dirname, '..', '..', 'migrations', '*.{ts,js}')],
    synchronize: false,
    migrationsRun: true,

    // En desarrollo, mostrar más logs para debugging
    logging: configService.isDevelopment ? ['query', 'error'] : ['error'],
  };
}

/**
 * Crea la configuración de TypeORM específica para seeds
 * Desactiva logging y synchronize para operaciones de seed
 */
export function createSeedTypeOrmConfig(
  configService: ConfigurationService,
): DataSourceOptions {
  const baseConfig = createTypeOrmConfig(configService);

  return {
    ...baseConfig,
    synchronize: false,
    logging: false,
  };
}
