import { PartialType } from '@nestjs/swagger';
import { CreateTipoCorseDto } from './create-tipo-corse.dto';

export class UpdateTipoCorseDto extends PartialType(CreateTipoCorseDto) {}
