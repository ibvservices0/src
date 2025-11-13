import { IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateHospitalDto {
  @ApiProperty({
    description: 'Descripción del hospital',
    example: 'Hospital Central',
  })
  @IsString()
  hospital_desc: string;

  @ApiPropertyOptional({
    description: 'Alias del hospital',
    example: 'H. Central',
  })
  @IsOptional()
  @IsString()
  hospital_alias?: string;

  @ApiPropertyOptional({
    description: 'Ciudad del hospital',
    example: 'Madrid',
  })
  @IsOptional()
  @IsString()
  hospital_ciudad?: string;
}
