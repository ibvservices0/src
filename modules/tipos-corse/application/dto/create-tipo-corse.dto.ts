import { IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTipoCorseDto {
  @ApiProperty({
    description: 'Descripción del tipo de corse',
    example: 'Corse rígido',
  })
  @IsString()
  tipo_desc: string;

  @ApiPropertyOptional({
    description: 'Alias del tipo de corse',
    example: 'Rígido',
  })
  @IsOptional()
  @IsString()
  tipo_alias?: string;
}
