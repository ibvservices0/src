import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CorseOrmEntity } from './infrastructure/corse.orm-entity';
import { CorseRepository } from './infrastructure/corse.repository';
import { CorseService } from './application/corse.service';
import { CorseController } from './presentation/corse.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CorseOrmEntity])],
  providers: [CorseRepository, CorseService],
  controllers: [CorseController],
})
export class CorseModule {}
