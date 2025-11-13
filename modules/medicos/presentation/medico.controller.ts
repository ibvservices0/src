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
import { CreateMedicoDto } from '../application/dto/create-medico.dto';
import { MedicoListResponseDto } from '../application/dto/medico-list-response.dto';
import { UpdateMedicoDto } from '../application/dto/update-medico.dto';
import { MedicoService } from '../application/medico.service';

@ApiBearerAuth()
@ApiTags('medicos')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('medicos')
export class MedicoController {
  constructor(private readonly service: MedicoService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get()
  @ApiOperation({
    summary: 'Obtener listado de médicos',
    description:
      'Obtiene todos los médicos registrados con opción de ordenación personalizada (optimizado - sin datos completos del usuario). ' +
      'Campos de ordenación válidos: medico_cod, medico_alias, medico_email, medico_nombre, medico_apellido1, medico_apellido2, medico_hospital_cod',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de médicos obtenido exitosamente',
    type: [MedicoListResponseDto],
  })
  findAll(
    @Query() sortParams?: SortParamsDto,
  ): Promise<MedicoListResponseDto[]> {
    return this.service.findAllOptimized(sortParams);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get('count')
  @ApiOperation({
    summary: 'Obtener número total de médicos',
    description:
      'Devuelve el número total de médicos registrados en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Número total de médicos obtenido exitosamente',
    type: 'number',
  })
  async getCount(): Promise<number> {
    return await this.service.count();
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener médico por ID',
    description: 'Obtiene un médico específico con toda su información',
  })
  @ApiResponse({
    status: 200,
    description: 'Médico encontrado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Médico no encontrado',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.Admin)
  @Post()
  @ApiOperation({
    summary: 'Crear nuevo médico',
    description:
      'Crea un nuevo médico en el sistema con toda su información personal y hospitalaria',
  })
  @ApiResponse({
    status: 201,
    description: 'Médico creado exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreateMedicoDto) {
    return this.service.create(dto);
  }

  @Roles(Role.Admin)
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar médico',
    description: 'Actualiza los datos de un médico existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Médico actualizado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Médico no encontrado',
  })
  update(@Param('id') id: string, @Body() dto: UpdateMedicoDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.Admin)
  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar médico',
    description: 'Elimina un médico del sistema de forma permanente',
  })
  @ApiResponse({
    status: 200,
    description: 'Médico eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Médico no encontrado',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
