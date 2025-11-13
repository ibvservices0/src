import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { ConfigurationService } from './config/configuration.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Obtener ConfigurationService
  const configService = app.get(ConfigurationService);

  // Configurar cookie parser para leer cookies HTTP-only
  app.use(cookieParser());

  // Configurar CORS usando ConfigurationService
  app.enableCors({
    origin: configService.app.corsOrigin,
    credentials: true, // Importante: permitir cookies en requests CORS
  });

  const dataSource = app.get(DataSource);
  await dataSource.runMigrations();

  // Configurar Swagger usando ConfigurationService
  if (configService.isDevelopment) {
    const swaggerConfig = configService.swagger;
    const config = new DocumentBuilder()
      .setTitle(swaggerConfig.title)
      .setVersion(swaggerConfig.version)
      .setDescription(swaggerConfig.description || '')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config, {
      operationIdFactory: (controllerKey: string, methodKey: string) =>
        methodKey,
      deepScanRoutes: true,
      extraModels: [],
    });
    SwaggerModule.setup(swaggerConfig.path, app, document);
  }

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Usar puerto desde ConfigurationService
  await app.listen(configService.app.port);
}
bootstrap().catch((error) => {
  console.error('Error starting the application:', error);
  process.exit(1);
});
