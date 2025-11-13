import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SesionOrmEntity } from '../sesiones/infrastructure/sesion.orm-entity';
import { ConsultaService } from './application/consulta.service';
import { ConsultaRepository } from './infrastructure/consulta.repository';
import { ConsultaController } from './presentation/consulta.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SesionOrmEntity])],
  controllers: [ConsultaController],
  providers: [ConsultaService, ConsultaRepository],
  exports: [ConsultaService],
})
export class ConsultaModule {}
