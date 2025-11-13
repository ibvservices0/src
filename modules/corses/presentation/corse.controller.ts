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
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from 'src/modules/auth/application/constants/roles.enum';
import { Roles } from 'src/modules/auth/presentation/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/modules/auth/presentation/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/presentation/guards/roles.guard';
import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { CorseService } from '../application/corse.service';
import { CorseListResponseDto } from '../application/dto/corse-list-response.dto';
import { CreateCorseDto } from '../application/dto/create-corse.dto';
import { UpdateCorseDto } from '../application/dto/update-corse.dto';

@ApiBearerAuth()
@ApiTags('corses')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('corses')
export class CorseController {
  constructor(private readonly service: CorseService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get()
  @ApiOperation({
    summary: 'Obtener listado de corses',
    description:
      'Obtiene todos los corses registrados con información del hospital y tipo, con opción de ordenación personalizada. ' +
      'Campos de ordenación válidos: corse_cod, corse_alias, corse_hospital_cod, corse_tipo_cod',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de corses obtenido exitosamente',
    type: [CorseListResponseDto],
  })
  findAll(
    @Query() sortParams?: SortParamsDto,
  ): Promise<CorseListResponseDto[]> {
    return this.service.findAllOptimized(sortParams);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get('count')
  @ApiOperation({
    summary: 'Obtener número total de corses',
    description: 'Devuelve el número total de corses registrados en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Número total de corses obtenido exitosamente',
    type: 'number',
  })
  async getCount(): Promise<number> {
    return await this.service.count();
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener corse por ID',
    description:
      'Obtiene un corse específico con toda su información, datos del hospital y tipo',
  })
  @ApiResponse({
    status: 200,
    description: 'Corse encontrado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Corse no encontrado',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.Admin, Role.Medico)
  @Post()
  @ApiOperation({
    summary: 'Crear nuevo corse',
    description:
      'Crea un nuevo corse en el sistema asignándolo a un hospital y tipo específico',
  })
  @ApiResponse({
    status: 201,
    description: 'Corse creado exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreateCorseDto) {
    return this.service.create(dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar corse',
    description: 'Actualiza los datos de un corse existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Corse actualizado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Corse no encontrado',
  })
  update(@Param('id') id: string, @Body() dto: UpdateCorseDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar corse',
    description: 'Elimina un corse del sistema de forma permanente',
  })
  @ApiResponse({
    status: 200,
    description: 'Corse eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Corse no encontrado',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
