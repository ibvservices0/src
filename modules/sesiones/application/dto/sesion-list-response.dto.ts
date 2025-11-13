import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para la respuesta del listado de sesiones (findAll)
 * Optimizado para incluir solo la información necesaria con el nombre completo del paciente y alias del corsé
 */
export class SesionListResponseDto {
  @ApiProperty({
    description: 'ID único de la sesión',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  sesion_id: string;

  @ApiProperty({
    description: 'Código numérico único de la sesión',
    example: 1,
    type: 'integer',
  })
  sesion_cod: number;

  @ApiProperty({
    description: 'Alias o nombre de la sesión',
    example: 'sesion01',
    maxLength: 120,
  })
  sesion_alias: string;

  @ApiProperty({
    description: 'Timestamp de la sesión en formato Unix',
    example: 1703000000000,
    type: 'integer',
    format: 'int64',
  })
  sesion_timestamp: number;

  @ApiProperty({
    description: 'Código del paciente asociado a la sesión',
    example: 1,
    type: 'integer',
  })
  sesion_paciente_cod: number;

  @ApiProperty({
    description: 'Código del corsé utilizado en la sesión',
    example: 1,
    type: 'integer',
  })
  sesion_corse_cod: number;

  @ApiProperty({
    description: 'Nombre completo del paciente (nombre + apellidos)',
    example: 'María González Martínez',
    required: false,
  })
  paciente_nombre_completo?: string;

  @ApiProperty({
    description: 'Alias del corsé utilizado en la sesión',
    example: 'corse01',
    maxLength: 100,
  })
  corse_alias: string;
}
