import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoCorseOrmEntity } from './infrastructure/tipoCorse.orm-entity';
import { TipoCorseRepository } from './infrastructure/tipoCorse.repository';
import { TipoCorseService } from './application/tipoCorse.service';
import { TipoCorseController } from './presentation/tipoCorse.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TipoCorseOrmEntity])],
  providers: [TipoCorseRepository, TipoCorseService],
  controllers: [TipoCorseController],
})
export class TipoCorseModule {}
