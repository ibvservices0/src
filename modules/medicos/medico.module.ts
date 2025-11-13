import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { MedicoService } from './application/medico.service';
import { MedicoOrmEntity } from './infrastructure/medico.orm-entity';
import { MedicoRepository } from './infrastructure/medico.repository';
import { MedicoController } from './presentation/medico.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([MedicoOrmEntity]),
    UsersModule, // Importar UsersModule para usar UsersService
  ],
  providers: [MedicoRepository, MedicoService],
  controllers: [MedicoController],
})
export class MedicoModule {}
