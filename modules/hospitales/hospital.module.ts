import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HospitalOrmEntity } from './infrastructure/hospital.orm-entity';
import { HospitalRepository } from './infrastructure/hospital.repository';
import { HospitalService } from './application/hospital.service';
import { HospitalController } from './presentation/hospital.controller';

@Module({
  imports: [TypeOrmModule.forFeature([HospitalOrmEntity])],
  providers: [HospitalRepository, HospitalService],
  controllers: [HospitalController],
})
export class HospitalModule {}
