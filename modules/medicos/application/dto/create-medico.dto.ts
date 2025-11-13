import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateMedicoDto {
  @ApiProperty({ description: 'Alias del médico', example: 'Dr. Martinez' })
  @IsString()
  medico_alias: string;

  @ApiProperty({
    description: 'Email del médico (se usará para crear usuario de login)',
    example: 'dr-martinez@hospital.com',
  })
  @IsString()
  medico_email: string;

  @ApiPropertyOptional({ description: 'Nombre', example: 'Javier' })
  @IsOptional()
  @IsString()
  medico_nombre?: string;

  @ApiPropertyOptional({ description: 'Primer apellido', example: 'Martinez' })
  @IsOptional()
  @IsString()
  medico_apellido1?: string;

  @ApiPropertyOptional({ description: 'Segundo apellido', example: 'Garcia' })
  @IsOptional()
  @IsString()
  medico_apellido2?: string;

  @ApiProperty({ description: 'Código del hospital', example: 1 })
  @IsInt()
  medico_hospital_cod: number;
}
