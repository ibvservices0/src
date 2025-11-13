import { Injectable, Logger } from '@nestjs/common';
import { BaseService } from '../../../common/database/base.service';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { PacienteOrmEntity } from '../infrastructure/paciente.orm-entity';
import { PacienteRepository } from '../infrastructure/paciente.repository';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { PacienteListResponseDto } from './dto/paciente-list-response.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';

@Injectable()
export class PacienteService extends BaseService<
  PacienteOrmEntity,
  CreatePacienteDto,
  UpdatePacienteDto
> {
  private readonly logger = new Logger(PacienteService.name);

  constructor(repository: PacienteRepository) {
    super(repository);
  }

  /**
   * Obtiene todos los pacientes optimizado sin cargar información completa
   * Incluye solo el nombre del hospital para optimizar la respuesta
   * Permite ordenación opcional mediante sortParams
   */
  async findAllOptimized(
    sortParams?: SortParamsDto,
  ): Promise<PacienteListResponseDto[]> {
    const { sortBy = 'paciente_cod', sortOrder = 'ASC' } = sortParams || {};

    const logMessage = sortParams
      ? `Obteniendo listado de pacientes ordenado por: ${sortBy} ${sortOrder}`
      : 'Obteniendo listado de pacientes';

    this.logger.log(logMessage);

    try {
      // Consulta con JOIN al hospital y ordenación opcional
      const pacientes = await this.repository.getAll(
        {
          relations: ['hospital'], // Solo cargar relación con hospital
          select: {
            paciente_id: true,
            paciente_cod: true,
            paciente_alias: true,
            paciente_vd_idu: true,
            paciente_vd_email: true,
            paciente_vd_birthday: true,
            paciente_vd_nombre: true,
            paciente_vd_apellido1: true,
            paciente_vd_apellido2: true,
            paciente_vd_genero: true,
            paciente_hospital_cod: true,
            hospital: {
              hospital_desc: true, // Solo traer el nombre del hospital
            },
          },
        },
        sortParams ? { field: sortBy, direction: sortOrder } : undefined,
      );

      const resultMessage = sortParams
        ? `Encontrados ${pacientes.length} pacientes ordenados por ${sortBy} ${sortOrder}`
        : `Encontrados ${pacientes.length} pacientes`;

      this.logger.log(resultMessage);

      // Mapear a DTO de respuesta optimizada
      return pacientes.map(
        (paciente): PacienteListResponseDto => ({
          paciente_id: paciente.paciente_id,
          paciente_cod: paciente.paciente_cod,
          paciente_alias: paciente.paciente_alias,
          paciente_vd_idu: paciente.paciente_vd_idu,
          paciente_vd_email: paciente.paciente_vd_email,
          paciente_vd_birthday: paciente.paciente_vd_birthday,
          paciente_vd_nombre: paciente.paciente_vd_nombre,
          paciente_vd_apellido1: paciente.paciente_vd_apellido1,
          paciente_vd_apellido2: paciente.paciente_vd_apellido2,
          paciente_vd_genero: paciente.paciente_vd_genero,
          paciente_hospital_cod: paciente.paciente_hospital_cod,
          hospital_desc:
            paciente.hospital?.hospital_desc || 'Hospital no especificado',
        }),
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(
        `Error obteniendo listado de pacientes: ${errorMessage}`,
      );
      throw error;
    }
  }
}
