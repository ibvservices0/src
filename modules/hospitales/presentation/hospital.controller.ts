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
import { CreateHospitalDto } from '../application/dto/create-hospital.dto';
import { UpdateHospitalDto } from '../application/dto/update-hospital.dto';
import { HospitalService } from '../application/hospital.service';

@ApiBearerAuth()
@ApiTags('hospitales')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('hospitales')
export class HospitalController {
  constructor(private readonly service: HospitalService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get()
  @ApiOperation({
    summary: 'Obtener listado de hospitales',
    description:
      'Obtiene todos los hospitales registrados con opción de ordenación personalizada. ' +
      'Campos de ordenación válidos: hospital_cod, hospital_desc, hospital_alias, hospital_ciudad',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de hospitales obtenido exitosamente',
  })
  findAll(@Query() sortParams?: SortParamsDto) {
    return this.service.findAllOptimized(sortParams);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get('count')
  @ApiOperation({
    summary: 'Obtener número total de hospitales',
    description:
      'Devuelve el número total de hospitales registrados en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Número total de hospitales obtenido exitosamente',
    type: 'number',
  })
  async getCount(): Promise<number> {
    return await this.service.count();
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener hospital por ID',
    description:
      'Obtiene un hospital específico con toda su información de ubicación y contacto',
  })
  @ApiResponse({
    status: 200,
    description: 'Hospital encontrado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Hospital no encontrado',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.Admin)
  @Post()
  @ApiOperation({
    summary: 'Crear nuevo hospital',
    description:
      'Crea un nuevo hospital en el sistema con toda su información de ubicación y contacto',
  })
  @ApiResponse({
    status: 201,
    description: 'Hospital creado exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreateHospitalDto) {
    return this.service.create(dto);
  }

  @Roles(Role.Admin)
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar hospital',
    description: 'Actualiza los datos de un hospital existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Hospital actualizado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Hospital no encontrado',
  })
  update(@Param('id') id: string, @Body() dto: UpdateHospitalDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.Admin)
  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar hospital',
    description: 'Elimina un hospital del sistema de forma permanente',
  })
  @ApiResponse({
    status: 200,
    description: 'Hospital eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Hospital no encontrado',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
