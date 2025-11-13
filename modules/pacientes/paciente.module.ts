import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PacienteOrmEntity } from './infrastructure/paciente.orm-entity';
import { PacienteRepository } from './infrastructure/paciente.repository';
import { PacienteService } from './application/paciente.service';
import { PacienteController } from './presentation/paciente.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PacienteOrmEntity])],
  providers: [PacienteRepository, PacienteService],
  controllers: [PacienteController],
})
export class PacienteModule {}
