import { Injectable, Logger } from '@nestjs/common';
import { BaseService } from '../../../common/database/base.service';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { TipoCorseOrmEntity } from '../infrastructure/tipoCorse.orm-entity';
import { TipoCorseRepository } from '../infrastructure/tipoCorse.repository';
import { CreateTipoCorseDto } from './dto/create-tipo-corse.dto';
import { UpdateTipoCorseDto } from './dto/update-tipo-corse.dto';

@Injectable()
export class TipoCorseService extends BaseService<
  TipoCorseOrmEntity,
  CreateTipoCorseDto,
  UpdateTipoCorseDto
> {
  private readonly logger = new Logger(TipoCorseService.name);

  constructor(repository: TipoCorseRepository) {
    super(repository);
  }

  /**
   * Obtiene todos los tipos de corse con opción de ordenación
   * @param sortParams - Parámetros opcionales de ordenación
   * @returns Lista de tipos de corse ordenados según los parámetros
   */
  async findAllOptimized(
    sortParams?: SortParamsDto,
  ): Promise<TipoCorseOrmEntity[]> {
    const { sortBy = 'tipo_cod', sortOrder = 'ASC' } = sortParams || {};

    const logMessage = sortParams
      ? `Obteniendo listado de tipos de corse ordenado por: ${sortBy} ${sortOrder}`
      : 'Obteniendo listado de tipos de corse';

    this.logger.log(logMessage);

    try {
      const tipos = await this.repository.getAll(
        undefined, // No necesitamos relaciones específicas para tipos
        sortParams ? { field: sortBy, direction: sortOrder } : undefined,
      );

      const resultMessage = sortParams
        ? `Encontrados ${tipos.length} tipos de corse ordenados por ${sortBy} ${sortOrder}`
        : `Encontrados ${tipos.length} tipos de corse`;

      this.logger.log(resultMessage);
      return tipos;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(
        `Error obteniendo listado de tipos de corse: ${errorMessage}`,
      );
      throw error;
    }
  }
}
