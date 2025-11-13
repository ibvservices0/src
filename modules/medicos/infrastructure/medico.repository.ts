import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { MedicoOrmEntity } from './medico.orm-entity';

@Injectable()
export class MedicoRepository extends BaseRepository<MedicoOrmEntity> {
  constructor(
    @InjectRepository(MedicoOrmEntity)
    repo: Repository<MedicoOrmEntity>,
  ) {
    super(repo, 'medico_id');
  }
}
