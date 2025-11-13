import { IsInt, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMedidaDto {
  @ApiProperty({ description: 'Código de la sesión', example: 1 })
  @IsInt()
  medida_sesion_cod: number;

  @ApiProperty({ description: 'Timestamp (epoch ms)', example: 1620000000000 })
  @IsInt()
  medida_timestamp: number;

  @ApiPropertyOptional({ description: 'Valor de la medida', example: 100 })
  @IsOptional()
  @IsInt()
  medida_valor?: number;

  @ApiPropertyOptional({ description: 'Sensor 1', example: 10 })
  @IsOptional()
  @IsInt()
  medida_sensor1?: number;

  @ApiPropertyOptional({ description: 'Sensor 2', example: 20 })
  @IsOptional()
  @IsInt()
  medida_sensor2?: number;

  @ApiPropertyOptional({ description: 'Sensor 3', example: 30 })
  @IsOptional()
  @IsInt()
  medida_sensor3?: number;
}
