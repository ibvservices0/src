import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';

import { UserOrmEntity } from '../infrastructure/user.orm-entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserOrmEntity)
    private usersRepo: Repository<UserOrmEntity>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  async setRefreshToken(userId: string, refreshToken: string | null) {
    await this.usersRepo.update(userId, { refreshToken: refreshToken ?? null });
  }

  async findByRefreshToken(refreshToken: string) {
    return this.usersRepo.findOne({ where: { refreshToken } });
  }

  async findById(id: string) {
    return this.usersRepo.findOne({ where: { id } });
  }

  async findByEmailOrId(identifier: string) {
    return this.usersRepo.findOne({
      where: [{ email: identifier }, { id: identifier }],
    });
  }

  async setTwoFaSecret(userId: string, secret: string | null) {
    await this.usersRepo.update(userId, { twoFaSecret: secret ?? undefined });
  }

  async setTwoFaEnabled(userId: string, enabled: boolean) {
    await this.usersRepo.update(userId, { isTwoFaEnabled: enabled });
  }

  async disableTwoFa(userId: string) {
    await this.usersRepo.update(userId, {
      isTwoFaEnabled: false,
      twoFaSecret: undefined,
    });
  }

  /**
   * Crea un nuevo usuario con email y contraseña por defecto
   * @param email Email del usuario
   * @param roles Roles del usuario (default: ['medico'])
   * @param defaultPassword Contraseña por defecto (default: '123456')
   * @returns Usuario creado
   */
  async createUser(
    email: string,
    roles: string[] = ['medico'],
    defaultPassword: string = '123456',
  ): Promise<UserOrmEntity> {
    // Verificar si ya existe un usuario con ese email
    const existingUser = await this.findByEmail(email);
    if (existingUser) {
      throw new Error(`Ya existe un usuario con el email: ${email}`);
    }

    // Hash de la contraseña
    const passwordHash = await bcrypt.hash(defaultPassword, 10);

    // Crear usuario
    const newUser = this.usersRepo.create({
      email,
      passwordHash,
      roles,
      isTwoFaEnabled: false,
    });

    return await this.usersRepo.save(newUser);
  }

  /**
   * Elimina un usuario por su ID
   * @param userId ID del usuario a eliminar
   * @returns void
   */
  async deleteUser(userId: string): Promise<void> {
    const user = await this.findById(userId);
    if (!user) {
      throw new Error(`No se encontró usuario con ID: ${userId}`);
    }

    await this.usersRepo.delete(userId);
  }

  /**
   * Actualiza la contraseña de un usuario
   * @param userId ID del usuario
   * @param newPasswordHash Hash de la nueva contraseña
   * @returns void
   */
  async updatePassword(userId: string, newPasswordHash: string): Promise<void> {
    const user = await this.findById(userId);
    if (!user) {
      throw new Error(`No se encontró usuario con ID: ${userId}`);
    }

    await this.usersRepo.update(userId, { passwordHash: newPasswordHash });
  }
}
