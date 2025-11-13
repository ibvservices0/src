import { IsString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSesionDto {
  @ApiProperty({ description: 'Alias de la sesión', example: 'Sesión 1' })
  @IsString()
  sesion_alias: string;

  @ApiProperty({ description: 'Timestamp (epoch ms)', example: 1620000000000 })
  @IsInt()
  sesion_timestamp: number;

  @ApiProperty({ description: 'Código del paciente', example: 1 })
  @IsInt()
  sesion_paciente_cod: number;

  @ApiProperty({ description: 'Código del corse', example: 1 })
  @IsInt()
  sesion_corse_cod: number;
}
