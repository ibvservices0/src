import { IsOptional, IsString, IsInt, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePacienteDto {
  @ApiProperty({ description: 'Alias del paciente', example: 'Juan Pérez' })
  @IsString()
  paciente_alias: string;

  @ApiPropertyOptional({ description: 'IDU del paciente', example: 'IDU123' })
  @IsOptional()
  @IsString()
  paciente_vd_idu?: string;

  @ApiPropertyOptional({
    description: 'Email del paciente',
    example: 'juan@example.com',
  })
  @IsOptional()
  @IsString()
  paciente_vd_email?: string;

  @ApiPropertyOptional({
    description: 'Fecha de nacimiento',
    example: '1990-01-01',
  })
  @IsOptional()
  @IsDateString()
  paciente_vd_birthday?: string;

  @ApiPropertyOptional({ description: 'Nombre', example: 'Juan' })
  @IsOptional()
  @IsString()
  paciente_vd_nombre?: string;

  @ApiPropertyOptional({ description: 'Primer apellido', example: 'Pérez' })
  @IsOptional()
  @IsString()
  paciente_vd_apellido1?: string;

  @ApiPropertyOptional({ description: 'Segundo apellido', example: 'García' })
  @IsOptional()
  @IsString()
  paciente_vd_apellido2?: string;

  @ApiPropertyOptional({ description: 'Género', example: 'Masculino' })
  @IsOptional()
  @IsString()
  paciente_vd_genero?: string;

  @ApiProperty({ description: 'Código del hospital', example: 1 })
  @IsInt()
  paciente_hospital_cod: number;
}
