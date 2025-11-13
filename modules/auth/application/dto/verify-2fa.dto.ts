import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VerifyTwoFaDto {
  @ApiProperty()
  @IsString()
  @Length(6, 6)
  code: string;
}
