import { Injectable, Logger } from '@nestjs/common';
import { BaseService } from '../../../common/database/base.service';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { HospitalOrmEntity } from '../infrastructure/hospital.orm-entity';
import { HospitalRepository } from '../infrastructure/hospital.repository';
import { CreateHospitalDto } from './dto/create-hospital.dto';
import { UpdateHospitalDto } from './dto/update-hospital.dto';

@Injectable()
export class HospitalService extends BaseService<
  HospitalOrmEntity,
  CreateHospitalDto,
  UpdateHospitalDto
> {
  private readonly logger = new Logger(HospitalService.name);

  constructor(repository: HospitalRepository) {
    super(repository);
  }

  /**
   * Obtiene todos los hospitales con opción de ordenación
   * @param sortParams - Parámetros opcionales de ordenación
   * @returns Lista de hospitales ordenados según los parámetros
   */
  async findAllOptimized(
    sortParams?: SortParamsDto,
  ): Promise<HospitalOrmEntity[]> {
    const { sortBy = 'hospital_cod', sortOrder = 'ASC' } = sortParams || {};

    const logMessage = sortParams
      ? `Obteniendo listado de hospitales ordenado por: ${sortBy} ${sortOrder}`
      : 'Obteniendo listado de hospitales';

    this.logger.log(logMessage);

    try {
      const hospitales = await this.repository.getAll(
        undefined, // No necesitamos relaciones específicas para hospitales
        sortParams ? { field: sortBy, direction: sortOrder } : undefined,
      );

      const resultMessage = sortParams
        ? `Encontrados ${hospitales.length} hospitales ordenados por ${sortBy} ${sortOrder}`
        : `Encontrados ${hospitales.length} hospitales`;

      this.logger.log(resultMessage);
      return hospitales;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(
        `Error obteniendo listado de hospitales: ${errorMessage}`,
      );
      throw error;
    }
  }
}
