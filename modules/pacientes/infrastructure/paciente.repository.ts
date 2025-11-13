import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { PacienteOrmEntity } from './paciente.orm-entity';

@Injectable()
export class PacienteRepository extends BaseRepository<PacienteOrmEntity> {
  constructor(
    @InjectRepository(PacienteOrmEntity)
    repo: Repository<PacienteOrmEntity>,
  ) {
    super(repo, 'paciente_id');
  }
}
