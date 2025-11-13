import { IsString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCorseDto {
  @ApiProperty({ description: 'Alias del corse', example: 'Corse 1' })
  @IsString()
  corse_alias: string;

  @ApiProperty({ description: 'Código del hospital', example: 1 })
  @IsInt()
  corse_hospital_cod: number;

  @ApiProperty({ description: 'Código del tipo de corse', example: 1 })
  @IsInt()
  corse_tipo_cod: number;
}
