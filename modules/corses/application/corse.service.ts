import { Injectable, Logger } from '@nestjs/common';
import { BaseService } from '../../../common/database/base.service';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { CorseOrmEntity } from '../infrastructure/corse.orm-entity';
import { CorseRepository } from '../infrastructure/corse.repository';
import { CorseListResponseDto } from './dto/corse-list-response.dto';
import { CreateCorseDto } from './dto/create-corse.dto';
import { UpdateCorseDto } from './dto/update-corse.dto';

@Injectable()
export class CorseService extends BaseService<
  CorseOrmEntity,
  CreateCorseDto,
  UpdateCorseDto
> {
  private readonly logger = new Logger(CorseService.name);

  constructor(repository: CorseRepository) {
    super(repository);
  }

  /**
   * Obtiene todos los corses optimizado sin cargar información completa
   * Incluye solo el nombre del hospital y descripción del tipo para optimizar la respuesta
   * Permite ordenación opcional mediante sortParams
   */
  async findAllOptimized(
    sortParams?: SortParamsDto,
  ): Promise<CorseListResponseDto[]> {
    const { sortBy = 'corse_cod', sortOrder = 'ASC' } = sortParams || {};

    const logMessage = sortParams
      ? `Obteniendo listado de corses ordenado por: ${sortBy} ${sortOrder}`
      : 'Obteniendo listado de corses';

    this.logger.log(logMessage);

    try {
      // Consulta con JOIN al hospital y tipo con ordenación opcional
      const corses = await this.repository.getAll(
        {
          relations: ['hospital', 'tipo'], // Solo cargar relaciones necesarias
          select: {
            corse_id: true,
            corse_cod: true,
            corse_alias: true,
            corse_hospital_cod: true,
            corse_tipo_cod: true,
            hospital: {
              hospital_desc: true, // Solo traer el nombre del hospital
            },
            tipo: {
              tipo_desc: true, // Solo traer la descripción del tipo
            },
          },
        },
        sortParams ? { field: sortBy, direction: sortOrder } : undefined,
      );

      const resultMessage = sortParams
        ? `Encontrados ${corses.length} corses ordenados por ${sortBy} ${sortOrder}`
        : `Encontrados ${corses.length} corses`;

      this.logger.log(resultMessage);

      // Mapear a DTO de respuesta optimizada
      return corses.map(
        (corse): CorseListResponseDto => ({
          corse_id: corse.corse_id,
          corse_cod: corse.corse_cod,
          corse_alias: corse.corse_alias,
          corse_hospital_cod: corse.corse_hospital_cod,
          corse_tipo_cod: corse.corse_tipo_cod,
          hospital_desc:
            corse.hospital?.hospital_desc || 'Hospital no especificado',
          tipo_desc: corse.tipo?.tipo_desc || 'Tipo no especificado',
        }),
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(`Error obteniendo listado de corses: ${errorMessage}`);
      throw error;
    }
  }
}
