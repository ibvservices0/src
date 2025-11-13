import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from 'src/modules/auth/application/constants/roles.enum';
import { Roles } from 'src/modules/auth/presentation/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/modules/auth/presentation/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/presentation/guards/roles.guard';
import { ConsultaService } from '../application/consulta.service';
import { SesionesResponseDto } from '../application/dto/consulta-response.dto';
import { FiltrosSesionDto } from '../application/dto/filtros-sesion.dto';
import { PaginacionDto } from '../application/dto/paginacion.dto';

@ApiBearerAuth()
@ApiTags('consultas')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('consultas')
export class ConsultaController {
  constructor(private readonly consultaService: ConsultaService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get('sesiones')
  @ApiOperation({
    summary: 'Buscar sesiones',
    description: `
      Busca sesiones basándose en uno de los siguientes parámetros obligatorios:
      - Código del paciente (pacienteCod)
      - Código del corsé (corseCod)
      - Código de la sesión (sesionCod)
    `,
  })
  @ApiResponse({
    status: 200,
    description: 'Sesiones encontradas',
    type: SesionesResponseDto,
  })
  @ApiResponse({
    status: 400,
    description:
      'Parámetros inválidos - debe proporcionar al menos uno de: pacienteCod, corseCod o sesionCod',
  })
  @ApiResponse({
    status: 401,
    description: 'No autorizado',
  })
  async buscarSesiones(
    @Query() filtros: FiltrosSesionDto,
    @Query() paginacion: PaginacionDto,
  ): Promise<SesionesResponseDto> {
    return this.consultaService.buscarSesiones(filtros, paginacion);
  }
}
