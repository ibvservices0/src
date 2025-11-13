import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para la respuesta del listado de médicos (findAll)
 * Excluye la información completa del usuario para optimizar la respuesta
 */
export class MedicoListResponseDto {
  @ApiProperty({
    description: 'ID único del médico',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  medico_id: string;

  @ApiProperty({
    description: 'Código numérico único del médico',
    example: 1,
    type: 'integer',
  })
  medico_cod: number;

  @ApiProperty({
    description: 'Alias o nombre de usuario del médico',
    example: 'dr.garcia',
    maxLength: 100,
  })
  medico_alias: string;

  @ApiProperty({
    description: 'Correo electrónico del médico',
    example: 'dr.garcia@hospital.com',
    maxLength: 120,
    required: false,
  })
  medico_email?: string;

  @ApiProperty({
    description: 'Nombre del médico',
    example: 'Juan',
    maxLength: 80,
    required: false,
  })
  medico_nombre?: string;

  @ApiProperty({
    description: 'Primer apellido del médico',
    example: 'García',
    maxLength: 80,
    required: false,
  })
  medico_apellido1?: string;

  @ApiProperty({
    description: 'Segundo apellido del médico',
    example: 'López',
    maxLength: 80,
    required: false,
  })
  medico_apellido2?: string;

  @ApiProperty({
    description: 'Código del hospital al que pertenece el médico',
    example: 1,
    type: 'integer',
  })
  medico_hospital_cod: number;

  @ApiProperty({
    description: 'Nombre/descripción del hospital al que pertenece el médico',
    example: 'Hospital General Universitario',
    maxLength: 255,
  })
  hospital_desc: string;

  @ApiProperty({
    description: 'ID del usuario asociado al médico (solo referencia)',
    example: '550e8400-e29b-41d4-a716-446655440000',
    format: 'uuid',
    required: false,
  })
  user_id?: string;
}
