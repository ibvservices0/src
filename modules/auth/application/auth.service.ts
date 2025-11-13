import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';

import { UsersService } from '../../users/application/users.service';
import { JwtPayload } from '../domain/jwt-payload.interface';
import { TwoFaService } from './two-fa.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly twoFaService: TwoFaService,
  ) {}

  async validateUser(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email);
    if (user && (await bcrypt.compare(pass, user.passwordHash))) {
      return user;
    }
    throw new UnauthorizedException();
  }

  async login(
    user: {
      id: string;
      email: string;
      roles: string[];
      isTwoFaEnabled?: boolean;
      twoFaSecret?: string;
    },
    twoFaCode?: string,
  ) {
    // Si el usuario tiene 2FA activado, requiere el código
    if (user.isTwoFaEnabled) {
      if (!twoFaCode) throw new UnauthorizedException('2FA code required');
      if (!user.twoFaSecret) throw new UnauthorizedException('2FA not setup');
      const valid = this.twoFaService.verifyCode(twoFaCode, user.twoFaSecret);
      if (!valid) throw new UnauthorizedException('Invalid 2FA code');
    }
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    };
    const access_token = this.jwtService.sign(payload);
    // Generate refresh token
    const refreshToken = randomBytes(64).toString('hex');
    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await this.usersService.setRefreshToken(user.id, refreshTokenHash);
    return {
      access_token,
      refresh_token: refreshToken,
    };
  }

  async generateTwoFaSecret(user: { userId: string; email: string }) {
    const { secret, otpauth } = this.twoFaService.generateSecret(user.email);
    await this.usersService.setTwoFaSecret(user.userId, secret);
    const qr: string = await this.twoFaService.generateQrCodeDataURL(otpauth);
    return { secret, otpauth, qr };
  }

  async turnOnTwoFa(user: { userId: string }, code: string) {
    const userEntity = await this.usersService.findById(user.userId);
    if (!userEntity?.twoFaSecret)
      throw new BadRequestException('2FA not initialized');
    const valid = this.twoFaService.verifyCode(code, userEntity.twoFaSecret);
    if (!valid) throw new UnauthorizedException('Invalid 2FA code');
    await this.usersService.setTwoFaEnabled(user.userId, true);
  }

  async turnOffTwoFa(user: { userId: string }, code: string) {
    const userEntity = await this.usersService.findById(user.userId);
    if (!userEntity?.twoFaSecret)
      throw new BadRequestException('2FA not enabled');
    const valid = this.twoFaService.verifyCode(code, userEntity.twoFaSecret);
    if (!valid) throw new UnauthorizedException('Invalid 2FA code');
    await this.usersService.disableTwoFa(user.userId);
  }

  async refreshToken(userId: string, refreshToken: string) {
    const user = await this.usersService.findByEmailOrId(userId);
    if (!user?.refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }
    const isMatch = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isMatch) throw new UnauthorizedException('Invalid refresh token');
    // Generate new tokens
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    };
    const access_token = this.jwtService.sign(payload);
    const newRefreshToken = randomBytes(64).toString('hex');
    const newRefreshTokenHash = await bcrypt.hash(newRefreshToken, 10);
    await this.usersService.setRefreshToken(user.id, newRefreshTokenHash);
    return {
      access_token,
      refresh_token: newRefreshToken,
    };
  }

  async logout(userId: string) {
    await this.usersService.setRefreshToken(userId, null);
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    // Obtener el usuario actual
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    // Verificar la contraseña actual
    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.passwordHash,
    );
    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Contraseña actual incorrecta');
    }

    // Verificar que la nueva contraseña no sea igual a la actual
    const isSamePassword = await bcrypt.compare(newPassword, user.passwordHash);
    if (isSamePassword) {
      throw new BadRequestException(
        'La nueva contraseña debe ser diferente a la actual',
      );
    }

    // Hash de la nueva contraseña
    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    // Actualizar la contraseña
    await this.usersService.updatePassword(userId, newPasswordHash);

    // Invalidar todos los tokens de refresh para mayor seguridad
    await this.usersService.setRefreshToken(userId, null);

    return { message: 'Contraseña actualizada correctamente' };
  }

  async adminChangePassword(
    adminUserId: string,
    targetUserId: string,
    newPassword: string,
    currentPassword?: string,
  ) {
    // Verificar que el usuario admin existe y tiene permisos
    const adminUser = await this.usersService.findById(adminUserId);
    if (!adminUser) {
      throw new UnauthorizedException('Administrador no encontrado');
    }

    // Verificar que el admin tiene rol de administrador
    if (!adminUser.roles.includes('admin')) {
      throw new UnauthorizedException(
        'No tienes permisos para cambiar contraseñas de otros usuarios',
      );
    }

    // Obtener el usuario objetivo
    const targetUser = await this.usersService.findById(targetUserId);
    if (!targetUser) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    // Si se proporciona contraseña actual, verificarla
    if (currentPassword) {
      const isCurrentPasswordValid = await bcrypt.compare(
        currentPassword,
        targetUser.passwordHash,
      );
      if (!isCurrentPasswordValid) {
        throw new UnauthorizedException('Contraseña actual incorrecta');
      }
    }

    // Verificar que la nueva contraseña no sea igual a la actual (si se puede comparar)
    const isSamePassword = await bcrypt.compare(
      newPassword,
      targetUser.passwordHash,
    );
    if (isSamePassword) {
      throw new BadRequestException(
        'La nueva contraseña debe ser diferente a la actual',
      );
    }

    // Hash de la nueva contraseña
    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    // Actualizar la contraseña
    await this.usersService.updatePassword(targetUserId, newPasswordHash);

    // Invalidar todos los tokens de refresh del usuario objetivo para mayor seguridad
    await this.usersService.setRefreshToken(targetUserId, null);

    return {
      message: `Contraseña del usuario ${targetUser.email} actualizada correctamente por el administrador`,
    };
  }

  async checkTwoFaStatus(email: string) {
    // Buscar usuario por email
    const user = await this.usersService.findByEmail(email);

    // Si el usuario no existe, por seguridad no revelamos esa información
    // Devolvemos una respuesta genérica
    if (!user) {
      return {
        email,
        isTwoFaEnabled: false,
        message: 'Usuario verificado',
      };
    }

    return {
      email: user.email,
      isTwoFaEnabled: user.isTwoFaEnabled || false,
      message: 'Usuario verificado',
    };
  }
}
