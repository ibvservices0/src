import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  Matches,
  MinLength,
  Validate,
  ValidateIf,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'MatchesProperty', async: false })
export class MatchesPropertyConstraint implements ValidatorConstraintInterface {
  validate(value: string, args: ValidationArguments): boolean {
    const [relatedPropertyName] = args.constraints as string[];
    const relatedValue = (args.object as Record<string, string>)[
      relatedPropertyName
    ];
    return value === relatedValue;
  }

  defaultMessage(): string {
    return 'Las contraseñas deben coincidir';
  }
}

export class AdminChangePasswordDto {
  @ApiProperty({
    description:
      'ID del usuario cuya contraseña se va a cambiar (solo para administradores)',
    example: 'uuid-del-usuario',
    required: false,
  })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiProperty({
    description:
      'Contraseña actual del usuario (requerida solo si no se especifica userId)',
    example: 'currentPassword123',
    required: false,
  })
  @ValidateIf((o: AdminChangePasswordDto) => !o.userId) // Solo requerido si no hay userId
  @IsString()
  currentPassword?: string;

  @ApiProperty({
    description:
      'Nueva contraseña (mínimo 8 caracteres, debe incluir mayúsculas, minúsculas y números)',
    example: 'NewSecurePass123',
  })
  @IsString()
  @MinLength(8, {
    message: 'La nueva contraseña debe tener al menos 8 caracteres',
  })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/, {
    message:
      'La nueva contraseña debe contener al menos una mayúscula, una minúscula y un número',
  })
  newPassword: string;

  @ApiProperty({
    description: 'Confirmación de la nueva contraseña',
    example: 'NewSecurePass123',
  })
  @IsString()
  @Validate(MatchesPropertyConstraint, ['newPassword'])
  confirmPassword: string;
}
