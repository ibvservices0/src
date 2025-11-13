import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { SesionOrmEntity } from '../../sesiones/infrastructure/sesion.orm-entity';
import { FiltrosSesionDto } from '../application/dto/filtros-sesion.dto';
import { PaginacionDto } from '../application/dto/paginacion.dto';

@Injectable()
export class ConsultaRepository {
  constructor(
    @InjectRepository(SesionOrmEntity)
    private readonly sesionRepo: Repository<SesionOrmEntity>,
  ) {}

  async buscarSesiones(filtros: FiltrosSesionDto, paginacion: PaginacionDto) {
    const query = this.sesionRepo
      .createQueryBuilder('sesion')
      .leftJoinAndSelect('sesion.paciente', 'paciente')
      .leftJoinAndSelect('sesion.corse', 'corse')
      .leftJoinAndSelect('corse.tipo', 'tipo');

    this.aplicarFiltrosSesion(query, filtros);

    return this.ejecutarConsultaPaginada(query, paginacion);
  }

  private aplicarFiltrosSesion(
    query: SelectQueryBuilder<SesionOrmEntity>,
    filtros: FiltrosSesionDto,
  ) {
    // Al menos uno de los tres parámetros debe estar presente
    if (filtros.pacienteCod) {
      query.andWhere('paciente.paciente_cod = :pacienteCod', {
        pacienteCod: filtros.pacienteCod,
      });
    }

    if (filtros.corseCod) {
      query.andWhere('corse.corse_cod = :corseCod', {
        corseCod: filtros.corseCod,
      });
    }

    if (filtros.sesionCod) {
      query.andWhere('sesion.sesion_cod = :sesionCod', {
        sesionCod: filtros.sesionCod,
      });
    }

    // Ordenar por fecha descendente
    query.orderBy('sesion.sesion_timestamp', 'DESC');
  }

  private async ejecutarConsultaPaginada(
    query: SelectQueryBuilder<SesionOrmEntity>,
    paginacion: PaginacionDto,
  ) {
    const { pagina, limite } = paginacion;
    const offset = (pagina - 1) * limite;

    const [resultados, total] = await query
      .skip(offset)
      .take(limite)
      .getManyAndCount();

    return {
      resultados,
      total,
      pagina,
      limite,
      totalPaginas: Math.ceil(total / limite),
    };
  }
}
