import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../../common/database/base.repository';
import { CorseOrmEntity } from './corse.orm-entity';

@Injectable()
export class CorseRepository extends BaseRepository<CorseOrmEntity> {
  constructor(
    @InjectRepository(CorseOrmEntity)
    repo: Repository<CorseOrmEntity>,
  ) {
    super(repo, 'corse_id');
  }
}
