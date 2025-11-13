import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { MedidaOrmEntity } from './medida.orm-entity';

@Injectable()
export class MedidaRepository extends BaseRepository<MedidaOrmEntity> {
  constructor(
    @InjectRepository(MedidaOrmEntity)
    repo: Repository<MedidaOrmEntity>,
  ) {
    super(repo);
  }
}
