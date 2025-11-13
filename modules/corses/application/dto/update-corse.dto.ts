import { PartialType } from '@nestjs/swagger';
import { CreateCorseDto } from './create-corse.dto';

export class UpdateCorseDto extends PartialType(CreateCorseDto) {}
