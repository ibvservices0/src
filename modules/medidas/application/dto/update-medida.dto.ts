import { PartialType } from '@nestjs/swagger';
import { CreateMedidaDto } from './create-medida.dto';

export class UpdateMedidaDto extends PartialType(CreateMedidaDto) {}
