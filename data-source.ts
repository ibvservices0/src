import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { createTypeOrmConfig } from './common/database/database.config';
import { ConfigurationService } from './config/configuration.service';

// Configuración de DataSource para migraciones usando ConfigurationService
const configService = new ConfigService();
const configurationService = new ConfigurationService(configService);

// DataSource para TypeORM CLI (migraciones)
export default new DataSource(createTypeOrmConfig(configurationService));
