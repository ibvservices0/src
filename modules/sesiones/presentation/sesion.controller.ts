import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from 'src/modules/auth/application/constants/roles.enum';
import { Roles } from 'src/modules/auth/presentation/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/modules/auth/presentation/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/presentation/guards/roles.guard';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { CreateSesionDto } from '../application/dto/create-sesion.dto';
import { SesionListResponseDto } from '../application/dto/sesion-list-response.dto';
import { UpdateSesionDto } from '../application/dto/update-sesion.dto';
import { SesionService } from '../application/sesion.service';

@ApiBearerAuth()
@ApiTags('sesiones')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('sesiones')
export class SesionController {
  constructor(private readonly service: SesionService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get()
  @ApiOperation({
    summary: 'Obtener listado de sesiones',
    description:
      'Obtiene todas las sesiones registradas con información del paciente y corsé, con opción de ordenación personalizada. ' +
      'Campos de ordenación válidos: sesion_cod, sesion_alias, sesion_timestamp, sesion_paciente_cod, sesion_corse_cod',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de sesiones obtenido exitosamente',
    type: [SesionListResponseDto],
  })
  findAll(
    @Query() sortParams?: SortParamsDto,
  ): Promise<SesionListResponseDto[]> {
    return this.service.findAllOptimized(sortParams);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get('count')
  @ApiOperation({
    summary: 'Obtener número total de sesiones',
    description:
      'Devuelve el número total de sesiones registradas en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Número total de sesiones obtenido exitosamente',
    type: 'number',
  })
  async getCount(): Promise<number> {
    return await this.service.count();
  }

  @Roles(Role.Admin, Role.Medico)
  @Get('exists/:sesionCod')
  @ApiOperation({
    summary: 'Verificar existencia de sesión por código',
    description:
      'Verifica si existe una sesión con el código especificado y devuelve un booleano',
  })
  @ApiParam({
    name: 'sesionCod',
    description: 'Código numérico de la sesión a verificar',
    example: 1,
    type: 'integer',
  })
  @ApiResponse({
    status: 200,
    description: 'Verificación de existencia realizada exitosamente',
    type: 'boolean',
  })
  @ApiResponse({
    status: 400,
    description: 'Código de sesión inválido',
  })
  async checkExists(@Param('sesionCod') sesionCod: string): Promise<boolean> {
    const sesionCodNumber = parseInt(sesionCod, 10);

    if (isNaN(sesionCodNumber)) {
      throw new Error('El código de sesión debe ser un número válido');
    }

    return await this.service.existsByCod(sesionCodNumber);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener sesión por ID',
    description:
      'Obtiene una sesión específica con toda su información, datos del paciente y corsé',
  })
  @ApiResponse({
    status: 200,
    description: 'Sesión encontrada exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Sesión no encontrada',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id/medidas')
  @ApiOperation({
    summary: 'Obtener medidas de una sesión',
    description:
      'Obtiene todas las medidas asociadas a una sesión específica, ordenadas por timestamp',
  })
  @ApiParam({
    name: 'id',
    description: 'ID de la sesión',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de medidas de la sesión obtenida correctamente',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          medida_id: { type: 'string', format: 'uuid' },
          medida_sesion_cod: { type: 'integer' },
          medida_timestamp: { type: 'integer', format: 'int64' },
          medida_valor: { type: 'integer', nullable: true },
          medida_sensor1: { type: 'integer', nullable: true },
          medida_sensor2: { type: 'integer', nullable: true },
          medida_sensor3: { type: 'integer', nullable: true },
        },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Sesión no encontrada',
  })
  async getMedidasBySesion(@Param('id') id: string) {
    return this.service.getMedidasBySesion(id);
  }

  @Roles(Role.Admin, Role.Medico)
  @Post()
  @ApiOperation({
    summary: 'Crear nueva sesión',
    description:
      'Crea una nueva sesión de uso de corsé asociándola a un paciente y corsé específico',
  })
  @ApiResponse({
    status: 201,
    description: 'Sesión creada exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreateSesionDto) {
    return this.service.create(dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar sesión',
    description: 'Actualiza los datos de una sesión existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Sesión actualizada exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Sesión no encontrada',
  })
  update(@Param('id') id: string, @Body() dto: UpdateSesionDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar sesión',
    description:
      'Elimina una sesión del sistema de forma permanente junto con todas sus medidas asociadas',
  })
  @ApiResponse({
    status: 200,
    description: 'Sesión eliminada exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Sesión no encontrada',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
