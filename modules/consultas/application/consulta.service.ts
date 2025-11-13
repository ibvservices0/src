import { BadRequestException, Injectable } from '@nestjs/common';
import { SesionOrmEntity } from '../../sesiones/infrastructure/sesion.orm-entity';
import { ConsultaRepository } from '../infrastructure/consulta.repository';
import {
  SesionesResponseDto,
  SesionResultadoDto,
} from './dto/consulta-response.dto';
import { FiltrosSesionDto } from './dto/filtros-sesion.dto';
import { PaginacionDto } from './dto/paginacion.dto';

@Injectable()
export class ConsultaService {
  constructor(private readonly consultaRepo: ConsultaRepository) {}

  async buscarSesiones(
    filtros: FiltrosSesionDto,
    paginacion: PaginacionDto,
  ): Promise<SesionesResponseDto> {
    // Validar que al menos uno de los parámetros obligatorios esté presente
    if (!filtros.pacienteCod && !filtros.corseCod && !filtros.sesionCod) {
      throw new BadRequestException(
        'Debe proporcionar al menos uno de los siguientes parámetros: pacienteCod, corseCod o sesionCod',
      );
    }

    const resultado = await this.consultaRepo.buscarSesiones(
      filtros,
      paginacion,
    );

    return {
      total: resultado.total,
      pagina: resultado.pagina,
      limite: resultado.limite,
      totalPaginas: resultado.totalPaginas,
      sesiones: this.transformarSesiones(resultado.resultados),
      filtrosAplicados: filtros,
    };
  }

  private transformarSesiones(
    sesiones: SesionOrmEntity[],
  ): SesionResultadoDto[] {
    return sesiones.map((sesion) => ({
      sesionId: sesion.sesion_id,
      sesionCod: sesion.sesion_cod,
      fecha: new Date(sesion.sesion_timestamp),
      paciente: {
        id: sesion.paciente?.paciente_id || '',
        codigo: sesion.paciente?.paciente_cod || 0,
        alias: sesion.paciente?.paciente_alias || '',
        nombre: sesion.paciente?.paciente_vd_nombre,
        apellidos:
          `${sesion.paciente?.paciente_vd_apellido1 || ''} ${sesion.paciente?.paciente_vd_apellido2 || ''}`.trim(),
      },
      corse: {
        id: sesion.corse?.corse_id || '',
        codigo: sesion.corse?.corse_cod || 0,
        alias: sesion.corse?.corse_alias || '',
        tipo: sesion.corse?.tipo?.tipo_alias, // Usando tipo_alias que existe en la entidad
      },
    }));
  }
}
