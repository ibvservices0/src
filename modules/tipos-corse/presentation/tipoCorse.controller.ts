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

import { SortParamsDto } from '../../../common/dto/sort-params.dto';
import { JwtAuthGuard } from '../../auth/presentation/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/presentation/guards/roles.guard';
import { CreateTipoCorseDto } from '../application/dto/create-tipo-corse.dto';
import { UpdateTipoCorseDto } from '../application/dto/update-tipo-corse.dto';
import { TipoCorseService } from '../application/tipoCorse.service';

@ApiBearerAuth()
@ApiTags('tipos-corse')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tipos-corse')
export class TipoCorseController {
  constructor(private readonly service: TipoCorseService) {}

  @Get()
  @ApiOperation({
    summary: 'Obtener listado de tipos de corse',
    description:
      'Obtiene todos los tipos de corse registrados con opción de ordenación personalizada. ' +
      'Campos de ordenación válidos: tipo_cod, tipo_desc',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de tipos de corse obtenido exitosamente',
  })
  findAll(@Query() sortParams?: SortParamsDto) {
    return this.service.findAllOptimized(sortParams);
  }

  @Get('count')
  @ApiOperation({
    summary: 'Obtener número total de tipos de corse',
    description:
      'Devuelve el número total de tipos de corse registrados en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Número total de tipos de corse obtenido exitosamente',
    type: 'number',
  })
  async getCount(): Promise<number> {
    return await this.service.count();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener tipo de corse por ID',
    description:
      'Obtiene un tipo de corse específico con toda su información y descripción detallada',
  })
  @ApiResponse({
    status: 200,
    description: 'Tipo de corse encontrado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Tipo de corse no encontrado',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({
    summary: 'Crear nuevo tipo de corse',
    description:
      'Crea un nuevo tipo de corse en el sistema con su descripción y características',
  })
  @ApiResponse({
    status: 201,
    description: 'Tipo de corse creado exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreateTipoCorseDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar tipo de corse',
    description: 'Actualiza los datos de un tipo de corse existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Tipo de corse actualizado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Tipo de corse no encontrado',
  })
  update(@Param('id') id: string, @Body() dto: UpdateTipoCorseDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar tipo de corse',
    description: 'Elimina un tipo de corse del sistema de forma permanente',
  })
  @ApiResponse({
    status: 200,
    description: 'Tipo de corse eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Tipo de corse no encontrado',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
