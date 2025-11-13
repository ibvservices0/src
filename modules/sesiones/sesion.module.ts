import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedidaOrmEntity } from '../medidas/infrastructure/medida.orm-entity';
import { SesionService } from './application/sesion.service';
import { SesionOrmEntity } from './infrastructure/sesion.orm-entity';
import { SesionRepository } from './infrastructure/sesion.repository';
import { SesionController } from './presentation/sesion.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SesionOrmEntity, MedidaOrmEntity])],
  providers: [SesionRepository, SesionService],
  controllers: [SesionController],
})
export class SesionModule {}
