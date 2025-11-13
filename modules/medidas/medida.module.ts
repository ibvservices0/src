import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedidaOrmEntity } from './infrastructure/medida.orm-entity';
import { MedidaRepository } from './infrastructure/medida.repository';
import { MedidaService } from './application/medida.service';
import { MedidaController } from './presentation/medida.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MedidaOrmEntity])],
  providers: [MedidaRepository, MedidaService],
  controllers: [MedidaController],
})
export class MedidaModule {}
