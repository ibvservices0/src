import { Injectable } from '@nestjs/common';
import { BaseService } from '../../../common/database/base.service';
import { MedidaOrmEntity } from '../infrastructure/medida.orm-entity';
import { MedidaRepository } from '../infrastructure/medida.repository';
import { CreateMedidaDto } from './dto/create-medida.dto';
import { UpdateMedidaDto } from './dto/update-medida.dto';

@Injectable()
export class MedidaService extends BaseService<
  MedidaOrmEntity,
  CreateMedidaDto,
  UpdateMedidaDto
> {
  constructor(repository: MedidaRepository) {
    super(repository);
  }
}
