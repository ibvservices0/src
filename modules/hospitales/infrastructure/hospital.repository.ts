import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { HospitalOrmEntity } from './hospital.orm-entity';

@Injectable()
export class HospitalRepository extends BaseRepository<HospitalOrmEntity> {
  constructor(
    @InjectRepository(HospitalOrmEntity)
    repo: Repository<HospitalOrmEntity>,
  ) {
    super(repo, 'hospital_id');
  }
}
