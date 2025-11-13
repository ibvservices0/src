import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { TipoCorseOrmEntity } from './tipoCorse.orm-entity';

@Injectable()
export class TipoCorseRepository extends BaseRepository<TipoCorseOrmEntity> {
  constructor(
    @InjectRepository(TipoCorseOrmEntity)
    repo: Repository<TipoCorseOrmEntity>,
  ) {
    super(repo, 'tipo_id');
  }
}
