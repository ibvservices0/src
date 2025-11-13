import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';

/**
 * DTO reutilizable para parámetros de ordenación
 */
export class SortParamsDto {
  @ApiProperty({
    description: 'Campo por el cual ordenar',
    example: 'created_at',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'El campo de ordenación debe ser un string' })
  sortBy?: string;

  @ApiProperty({
    description: 'Dirección del ordenamiento',
    example: 'ASC',
    enum: ['ASC', 'DESC'],
    required: false,
    default: 'ASC',
  })
  @IsOptional()
  @IsIn(['ASC', 'DESC'], { message: 'El orden debe ser ASC o DESC' })
  sortOrder?: 'ASC' | 'DESC' = 'ASC';
}
