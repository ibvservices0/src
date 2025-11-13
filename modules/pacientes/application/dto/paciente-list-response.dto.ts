import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para la respuesta del listado de pacientes (findAll)
 * Optimizado para incluir solo la información necesaria con el nombre del hospital
 */
export class PacienteListResponseDto {
  @ApiProperty({
    description: 'ID único del paciente',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  paciente_id: string;

  @ApiProperty({
    description: 'Código numérico único del paciente',
    example: 1,
    type: 'integer',
  })
  paciente_cod: number;

  @ApiProperty({
    description: 'Alias o nombre de usuario del paciente',
    example: 'paciente01',
    maxLength: 100,
  })
  paciente_alias: string;

  @ApiProperty({
    description: 'IDU (identificación única) del paciente',
    example: '12345678A',
    maxLength: 80,
    required: false,
  })
  paciente_vd_idu?: string;

  @ApiProperty({
    description: 'Correo electrónico del paciente',
    example: 'paciente@email.com',
    maxLength: 120,
    required: false,
  })
  paciente_vd_email?: string;

  @ApiProperty({
    description: 'Fecha de nacimiento del paciente',
    example: '1990-01-15',
    type: 'string',
    format: 'date',
    required: false,
  })
  paciente_vd_birthday?: Date;

  @ApiProperty({
    description: 'Nombre del paciente',
    example: 'María',
    maxLength: 80,
    required: false,
  })
  paciente_vd_nombre?: string;

  @ApiProperty({
    description: 'Primer apellido del paciente',
    example: 'González',
    maxLength: 80,
    required: false,
  })
  paciente_vd_apellido1?: string;

  @ApiProperty({
    description: 'Segundo apellido del paciente',
    example: 'Martínez',
    maxLength: 80,
    required: false,
  })
  paciente_vd_apellido2?: string;

  @ApiProperty({
    description: 'Género del paciente',
    example: 'Femenino',
    maxLength: 20,
    required: false,
  })
  paciente_vd_genero?: string;

  @ApiProperty({
    description: 'Código del hospital al que pertenece el paciente',
    example: 1,
    type: 'integer',
  })
  paciente_hospital_cod: number;

  @ApiProperty({
    description: 'Nombre/descripción del hospital al que pertenece el paciente',
    example: 'Hospital General Universitario',
    maxLength: 255,
  })
  hospital_desc: string;
}
