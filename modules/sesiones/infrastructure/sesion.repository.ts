import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { SesionOrmEntity } from './sesion.orm-entity';

@Injectable()
export class SesionRepository extends BaseRepository<SesionOrmEntity> {
  constructor(
    @InjectRepository(SesionOrmEntity)
    repo: Repository<SesionOrmEntity>,
  ) {
    super(repo, 'sesion_id');
  }
}
