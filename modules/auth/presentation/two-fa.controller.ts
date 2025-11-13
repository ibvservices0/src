import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from '../application/auth.service';
import { VerifyTwoFaDto } from '../application/dto/verify-2fa.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiBearerAuth()
@ApiTags('2fa')
@Controller('auth/2fa')
export class TwoFaController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  @ApiOperation({ summary: 'Generar QR y secreto para Google Authenticator' })
  @UseGuards(JwtAuthGuard)
  @Get('setup')
  async generate(@Request() req: { user: { userId: string; email: string } }) {
    return this.authService.generateTwoFaSecret(req.user);
  }

  @ApiOperation({ summary: 'Activar 2FA verificando el código inicial' })
  @ApiBody({ type: VerifyTwoFaDto })
  @UseGuards(JwtAuthGuard)
  @Post('enable')
  async enable(
    @Request() req: { user: { userId: string } },
    @Body() dto: VerifyTwoFaDto,
  ) {
    await this.authService.turnOnTwoFa(req.user, dto.code);
    return { ok: true };
  }

  @ApiOperation({ summary: 'Desactivar 2FA (requiere código actual)' })
  @ApiBody({ type: VerifyTwoFaDto })
  @UseGuards(JwtAuthGuard)
  @Post('disable')
  async disable(
    @Request() req: { user: { userId: string } },
    @Body() dto: VerifyTwoFaDto,
  ) {
    await this.authService.turnOffTwoFa(req.user, dto.code);
    return { ok: true };
  }
}
