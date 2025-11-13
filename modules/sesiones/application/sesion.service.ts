import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../../common/database/base.service';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { MedidaOrmEntity } from '../../medidas/infrastructure/medida.orm-entity';
import { SesionOrmEntity } from '../infrastructure/sesion.orm-entity';
import { SesionRepository } from '../infrastructure/sesion.repository';
import { CreateSesionDto } from './dto/create-sesion.dto';
import { SesionListResponseDto } from './dto/sesion-list-response.dto';
import { UpdateSesionDto } from './dto/update-sesion.dto';

@Injectable()
export class SesionService extends BaseService<
  SesionOrmEntity,
  CreateSesionDto,
  UpdateSesionDto
> {
  constructor(
    repository: SesionRepository,
    @InjectRepository(MedidaOrmEntity)
    private readonly medidaRepository: Repository<MedidaOrmEntity>,
  ) {
    super(repository);
  }

  /**
   * Obtiene todas las sesiones optimizado sin cargar información completa
   * Incluye el nombre completo del paciente y el alias del corsé para optimizar la respuesta
   * Permite ordenación opcional mediante sortParams
   */
  async findAllOptimized(
    sortParams?: SortParamsDto,
  ): Promise<SesionListResponseDto[]> {
    const { sortBy = 'sesion_cod', sortOrder = 'ASC' } = sortParams || {};

    try {
      // Consulta con JOIN al paciente y corsé con ordenación opcional
      const sesiones = await this.repository.getAll(
        {
          relations: ['paciente', 'corse'], // Solo cargar relaciones necesarias
          select: {
            sesion_id: true,
            sesion_cod: true,
            sesion_alias: true,
            sesion_timestamp: true,
            sesion_paciente_cod: true,
            sesion_corse_cod: true,
            paciente: {
              paciente_vd_nombre: true,
              paciente_vd_apellido1: true,
              paciente_vd_apellido2: true,
            },
            corse: {
              corse_alias: true,
            },
          },
        },
        sortParams ? { field: sortBy, direction: sortOrder } : undefined,
      );

      // Mapear a DTO de respuesta optimizada
      return sesiones.map((sesion): SesionListResponseDto => {
        // Construir nombre completo del paciente
        const nombreCompleto = [
          sesion.paciente?.paciente_vd_nombre,
          sesion.paciente?.paciente_vd_apellido1,
          sesion.paciente?.paciente_vd_apellido2,
        ]
          .filter(Boolean)
          .join(' ');

        return {
          sesion_id: sesion.sesion_id,
          sesion_cod: sesion.sesion_cod,
          sesion_alias: sesion.sesion_alias,
          sesion_timestamp: sesion.sesion_timestamp,
          sesion_paciente_cod: sesion.sesion_paciente_cod,
          sesion_corse_cod: sesion.sesion_corse_cod,
          paciente_nombre_completo:
            nombreCompleto || 'Paciente no especificado',
          corse_alias: sesion.corse?.corse_alias || 'Corsé no especificado',
        };
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      throw new Error(`Error obteniendo listado de sesiones: ${errorMessage}`);
    }
  }

  /**
   * Verifica si existe una sesión por su código
   * @param sesionCod Código numérico de la sesión
   * @returns Booleano indicando si la sesión existe
   */
  async existsByCod(sesionCod: number): Promise<boolean> {
    try {
      const count = await this.repository.count({
        where: {
          sesion_cod: sesionCod,
        },
      });
      return count > 0;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';
      throw new Error(
        `Error verificando existencia de sesión con código ${sesionCod}: ${errorMessage}`,
      );
    }
  }

  /**
   * Obtiene todas las medidas asociadas a una sesión específica
   * @param sesionId ID de la sesión
   * @returns Array de medidas de la sesión
   */
  async getMedidasBySesion(sesionId: string): Promise<MedidaOrmEntity[]> {
    // Primero verificar que la sesión existe
    const sesion = await this.findOne(sesionId);
    if (!sesion) {
      throw new Error(`No se encontró sesión con ID: ${sesionId}`);
    }

    // Buscar medidas por el sesion_cod (no por sesion_id)
    return await this.medidaRepository.find({
      where: {
        medida_sesion_cod: sesion.sesion_cod,
      },
      order: {
        medida_timestamp: 'ASC', // Ordenar por timestamp ascendente
      },
    });
  }
}
