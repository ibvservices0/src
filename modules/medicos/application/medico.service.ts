import { Injectable, Logger } from '@nestjs/common';
import { BaseService } from '../../../common/database/base.service';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { UsersService } from '../../users/application/users.service';
import { MedicoOrmEntity } from '../infrastructure/medico.orm-entity';
import { MedicoRepository } from '../infrastructure/medico.repository';
import { CreateMedicoDto } from './dto/create-medico.dto';
import { MedicoListResponseDto } from './dto/medico-list-response.dto';
import { UpdateMedicoDto } from './dto/update-medico.dto';

@Injectable()
export class MedicoService extends BaseService<
  MedicoOrmEntity,
  CreateMedicoDto,
  UpdateMedicoDto
> {
  private readonly logger = new Logger(MedicoService.name);

  constructor(
    repository: MedicoRepository,
    private readonly usersService: UsersService,
  ) {
    super(repository);
  }

  /**
   * Obtiene todos los médicos sin cargar la información completa del usuario
   * Optimizado para listados donde no se necesita toda la información del usuario
   * Permite ordenación opcional mediante sortParams
   */
  async findAllOptimized(
    sortParams?: SortParamsDto,
  ): Promise<MedicoListResponseDto[]> {
    const { sortBy = 'medico_cod', sortOrder = 'ASC' } = sortParams || {};

    const logMessage = sortParams
      ? `Obteniendo listado de médicos ordenado por: ${sortBy} ${sortOrder}`
      : 'Obteniendo listado de médicos';

    this.logger.log(logMessage);

    try {
      // Consulta con JOIN al hospital y ordenación opcional
      const medicos = await this.repository.getAll(
        {
          relations: ['hospital'], // Solo cargar relación con hospital
          select: {
            medico_id: true,
            medico_cod: true,
            medico_alias: true,
            medico_email: true,
            medico_nombre: true,
            medico_apellido1: true,
            medico_apellido2: true,
            medico_hospital_cod: true,
            user_id: true,
            hospital: {
              hospital_desc: true, // Solo traer el nombre del hospital
            },
          },
        },
        sortParams ? { field: sortBy, direction: sortOrder } : undefined,
      );

      const resultMessage = sortParams
        ? `Encontrados ${medicos.length} médicos ordenados por ${sortBy} ${sortOrder}`
        : `Encontrados ${medicos.length} médicos`;

      this.logger.log(resultMessage);

      // Mapear a DTO de respuesta optimizada
      return medicos.map(
        (medico): MedicoListResponseDto => ({
          medico_id: medico.medico_id,
          medico_cod: medico.medico_cod,
          medico_alias: medico.medico_alias,
          medico_email: medico.medico_email,
          medico_nombre: medico.medico_nombre,
          medico_apellido1: medico.medico_apellido1,
          medico_apellido2: medico.medico_apellido2,
          medico_hospital_cod: medico.medico_hospital_cod,
          hospital_desc:
            medico.hospital?.hospital_desc || 'Hospital no especificado',
          user_id: medico.user_id,
        }),
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(`Error obteniendo listado de médicos: ${errorMessage}`);
      throw error;
    }
  }

  /**
   * Crea un médico y automáticamente crea un usuario asociado
   */
  async create(createDto: CreateMedicoDto): Promise<MedicoOrmEntity> {
    this.logger.log(`Creando médico: ${createDto.medico_alias}`);

    try {
      // 1. Crear usuario con email del médico y contraseña por defecto
      this.logger.log(`Creando usuario para email: ${createDto.medico_email}`);
      const user = await this.usersService.createUser(
        createDto.medico_email,
        ['medico'], // Rol por defecto para médicos
        '123456', // Contraseña por defecto
      );

      this.logger.log(`Usuario creado con ID: ${user.id}`);

      // 2. Crear médico con la FK al usuario creado
      const medicoData = {
        ...createDto,
        user_id: user.id, // Asignar el ID del usuario creado
      };

      const medico = await super.create(medicoData);

      this.logger.log(`Médico creado con ID: ${medico.medico_id}`);
      this.logger.log(
        `Credenciales de acceso - Email: ${createDto.medico_email}, Contraseña: 123456`,
      );

      return medico;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(`Error creando médico: ${errorMessage}`);
      throw error;
    }
  }

  /**
   * Elimina un médico y automáticamente elimina su usuario asociado
   * El orden es importante: primero médico, luego usuario (por FK constraints)
   */
  async delete(id: string): Promise<void> {
    this.logger.log(`Iniciando eliminación del médico con ID: ${id}`);

    try {
      // 1. Buscar el médico con su usuario asociado
      const medico = await this.findOne(id);
      if (!medico) {
        throw new Error(`No se encontró médico con ID: ${id}`);
      }

      this.logger.log(
        `Médico encontrado: ${medico.medico_alias} (${medico.medico_email})`,
      );

      // 2. Guardar referencia al user_id antes de eliminar
      const userId = medico.user_id;
      const userEmail = medico.medico_email;

      // 3. Eliminar el médico primero (respeta FK constraints)
      this.logger.log(`Eliminando médico: ${medico.medico_alias}`);
      await super.delete(id);
      this.logger.log(`Médico eliminado correctamente`);

      // 4. Eliminar el usuario asociado si existe
      if (userId) {
        this.logger.log(
          `Eliminando usuario asociado: ${userEmail} (ID: ${userId})`,
        );
        await this.usersService.deleteUser(userId);
        this.logger.log(`Usuario asociado eliminado correctamente`);
      } else {
        this.logger.warn(
          `Médico ${medico.medico_alias} no tenía usuario asociado`,
        );
      }

      this.logger.log(
        `Eliminación completa exitosa - Médico: ${medico.medico_alias}, Email: ${userEmail}`,
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(`Error eliminando médico: ${errorMessage}`);

      // Re-lanzar el error para que el controlador pueda manejarlo
      throw error;
    }
  }
}
