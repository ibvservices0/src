import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para la respuesta del listado de corses (findAll)
 * Optimizado para incluir solo la información necesaria con el nombre del hospital y tipo
 */
export class CorseListResponseDto {
  @ApiProperty({
    description: 'ID único del corse',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  corse_id: string;

  @ApiProperty({
    description: 'Código numérico único del corse',
    example: 1,
    type: 'integer',
  })
  corse_cod: number;

  @ApiProperty({
    description: 'Alias o nombre del corse',
    example: 'corse01',
    maxLength: 100,
  })
  corse_alias: string;

  @ApiProperty({
    description: 'Código del hospital al que pertenece el corse',
    example: 1,
    type: 'integer',
  })
  corse_hospital_cod: number;

  @ApiProperty({
    description: 'Código del tipo de corse',
    example: 1,
    type: 'integer',
  })
  corse_tipo_cod: number;

  @ApiProperty({
    description: 'Nombre/descripción del hospital al que pertenece el corse',
    example: 'Hospital General Universitario',
    maxLength: 255,
  })
  hospital_desc: string;

  @ApiProperty({
    description: 'Descripción del tipo de corse',
    example: 'Corse Correctivo',
    maxLength: 255,
  })
  tipo_desc: string;
}
