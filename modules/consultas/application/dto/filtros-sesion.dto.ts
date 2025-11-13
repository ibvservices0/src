import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, ValidateIf } from 'class-validator';

export class FiltrosSesionDto {
  @ApiProperty({
    description:
      'Código del paciente (requerido si no se proporciona corseCod ni sesionCod)',
    required: false,
  })
  @ValidateIf((o: FiltrosSesionDto) => !o.corseCod && !o.sesionCod)
  @Transform(({ value }) => parseInt(value as string))
  @IsInt({
    message:
      'pacienteCod debe ser un número entero cuando no se proporciona corseCod ni sesionCod',
  })
  pacienteCod?: number;

  @ApiProperty({
    description:
      'Código del corsé (requerido si no se proporciona pacienteCod ni sesionCod)',
    required: false,
  })
  @ValidateIf((o: FiltrosSesionDto) => !o.pacienteCod && !o.sesionCod)
  @Transform(({ value }) => parseInt(value as string))
  @IsInt({
    message:
      'corseCod debe ser un número entero cuando no se proporciona pacienteCod ni sesionCod',
  })
  corseCod?: number;

  @ApiProperty({
    description:
      'Código de la sesión (requerido si no se proporciona pacienteCod ni corseCod)',
    required: false,
  })
  @ValidateIf((o: FiltrosSesionDto) => !o.pacienteCod && !o.corseCod)
  @Transform(({ value }) => parseInt(value as string))
  @IsInt({
    message:
      'sesionCod debe ser un número entero cuando no se proporciona pacienteCod ni corseCod',
  })
  sesionCod?: number;
}
