import {
  Body,
  Controller,
  HttpCode,
  Post,
  Request,
  Response,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Response as ExpressResponse } from 'express';
import { AuthService } from '../application/auth.service';
import { AdminChangePasswordDto } from '../application/dto/admin-change-password.dto';
import { Login2FaDto } from '../application/dto/login-2fa.dto';
import { LoginDto } from '../application/dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';
@ApiBearerAuth()
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Establece cookies JWT seguras en la respuesta
   */
  private setJwtCookies(
    response: ExpressResponse,
    accessToken: string,
    refreshToken: string,
  ): void {
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
      sameSite: 'strict' as const,
      maxAge: 15 * 60 * 1000, // 15 minutos para access token
    };

    const refreshCookieOptions = {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días para refresh token
    };

    response.cookie('access_token', accessToken, cookieOptions);
    response.cookie('refresh_token', refreshToken, refreshCookieOptions);
  }

  /**
   * Limpia las cookies JWT
   */
  private clearJwtCookies(response: ExpressResponse): void {
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
    };

    response.clearCookie('access_token', cookieOptions);
    response.clearCookie('refresh_token', cookieOptions);
  }

  @ApiOperation({
    summary: 'Verificar si un usuario tiene 2FA habilitado',
    description:
      'Endpoint público para verificar si un usuario tiene autenticación de dos factores habilitada antes del login',
  })
  @ApiBody({
    schema: {
      properties: {
        email: { type: 'string', format: 'email' },
      },
      required: ['email'],
    },
  })
  @Post('check-2fa')
  @HttpCode(200)
  async checkTwoFa(@Body() body: { email: string }) {
    return await this.authService.checkTwoFaStatus(body.email);
  }

  @ApiOperation({
    summary: 'Obtener token JWT de acceso y token de actualización',
    description:
      'Login con cookies HTTP-only seguras y respuesta JSON para compatibilidad',
  })
  @ApiBody({ type: LoginDto })
  @Post('login')
  @UseGuards(LocalAuthGuard)
  async login(
    @Request() req: { user: { id: string; email: string; roles: string[] } },
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    const authResult = await this.authService.login(req.user);

    // Establecer cookies seguras
    this.setJwtCookies(res, authResult.access_token, authResult.refresh_token);

    // También devolver en respuesta JSON para compatibilidad
    return authResult;
  }

  @ApiOperation({
    summary:
      'Obtener token JWT de acceso y token de actualización (con soporte 2FA)',
    description: 'Login con 2FA usando cookies HTTP-only seguras',
  })
  @ApiBody({ type: Login2FaDto })
  @Post('login-2fa')
  @UseGuards(LocalAuthGuard)
  async loginWith2Fa(
    @Request()
    req: {
      user: {
        id: string;
        email: string;
        roles: string[];
        isTwoFaEnabled?: boolean;
        twoFaSecret?: string;
      };
    },
    @Body() body: Login2FaDto,
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    const authResult = await this.authService.login(req.user, body.twoFaCode);

    // Establecer cookies seguras
    this.setJwtCookies(res, authResult.access_token, authResult.refresh_token);

    // También devolver en respuesta JSON para compatibilidad
    return authResult;
  }

  @ApiOperation({
    summary: 'Actualizar token JWT de acceso usando token de actualización',
    description: 'Acepta refresh token desde cookie o body para compatibilidad',
  })
  @ApiBody({
    schema: {
      properties: {
        userId: { type: 'string' },
        refreshToken: { type: 'string' },
      },
      required: ['userId'],
    },
  })
  @Post('refresh')
  @HttpCode(200)
  async refresh(
    @Body() body: { userId: string; refreshToken?: string },
    @Request() req: { cookies?: Record<string, string> },
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    // Intentar obtener refresh token desde cookie primero, luego desde body
    const refreshToken = req.cookies?.refresh_token || body.refreshToken;

    if (!refreshToken) {
      throw new Error('Refresh token no encontrado en cookie ni en body');
    }

    const authResult = await this.authService.refreshToken(
      body.userId,
      refreshToken,
    );

    // Actualizar cookies con los nuevos tokens
    this.setJwtCookies(res, authResult.access_token, authResult.refresh_token);

    return authResult;
  }

  @ApiOperation({
    summary: 'Cerrar sesión e invalidar token de actualización',
    description: 'Limpia cookies JWT y revoca tokens en el servidor',
  })
  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  async logout(
    @Request() req: { user: { userId: string } },
    @Response({ passthrough: true }) res: ExpressResponse,
  ) {
    await this.authService.logout(req.user.userId);

    // Limpiar cookies JWT
    this.clearJwtCookies(res);

    return { message: 'Sesión cerrada' };
  }

  @ApiOperation({
    summary: 'Verificar estado de autenticación',
    description:
      'Verifica si el usuario está autenticado y devuelve información básica',
  })
  @Post('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  getProfile(
    @Request()
    req: {
      user: { userId: string; email: string; roles: string[] };
    },
  ) {
    return {
      userId: req.user.userId,
      email: req.user.email,
      roles: req.user.roles,
      authenticated: true,
    };
  }

  @ApiOperation({
    summary: 'Cambiar contraseña (usuario o administrador)',
    description: [
      'Flujo dual para cambio de contraseña:',
      '• Sin userId: Usuario cambia su propia contraseña (currentPassword requerido)',
      '• Con userId: Administrador cambia contraseña de otro usuario (currentPassword opcional)',
    ].join(' '),
  })
  @ApiBody({ type: AdminChangePasswordDto })
  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  async changePassword(
    @Request() req: { user: { userId: string; roles: string[] } },
    @Body() changePasswordDto: AdminChangePasswordDto,
  ) {
    // Flujo 1: Usuario cambia su propia contraseña (sin userId en el DTO)
    if (!changePasswordDto.userId) {
      if (!changePasswordDto.currentPassword) {
        throw new Error(
          'currentPassword es requerido cuando cambias tu propia contraseña',
        );
      }

      return await this.authService.changePassword(
        req.user.userId,
        changePasswordDto.currentPassword,
        changePasswordDto.newPassword,
      );
    }

    // Flujo 2: Administrador cambia contraseña de otro usuario
    return await this.authService.adminChangePassword(
      req.user.userId, // ID del admin que ejecuta la acción
      changePasswordDto.userId, // ID del usuario objetivo
      changePasswordDto.newPassword,
      changePasswordDto.currentPassword, // Opcional para admin
    );
  }
}
