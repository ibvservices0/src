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
import { CreatePacienteDto } from '../application/dto/create-paciente.dto';
import { PacienteListResponseDto } from '../application/dto/paciente-list-response.dto';
import { UpdatePacienteDto } from '../application/dto/update-paciente.dto';
import { PacienteService } from '../application/paciente.service';

@ApiBearerAuth()
@ApiTags('pacientes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('pacientes')
export class PacienteController {
  constructor(private readonly service: PacienteService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get()
  @ApiOperation({
    summary: 'Obtener listado de pacientes',
    description:
      'Obtiene todos los pacientes registrados con información del hospital y opción de ordenación personalizada. ' +
      'Campos de ordenación válidos: paciente_cod, paciente_alias, paciente_vd_idu, paciente_vd_email, paciente_vd_nombre, paciente_vd_apellido1, paciente_vd_apellido2, paciente_vd_genero, paciente_hospital_cod',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de pacientes obtenido exitosamente',
    type: [PacienteListResponseDto],
  })
  findAll(
    @Query() sortParams?: SortParamsDto,
  ): Promise<PacienteListResponseDto[]> {
    return this.service.findAllOptimized(sortParams);
  }

  @Roles(Role.Admin, Role.Medico)
  @Get('count')
  @ApiOperation({
    summary: 'Obtener número total de pacientes',
    description:
      'Devuelve el número total de pacientes registrados en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Número total de pacientes obtenido exitosamente',
    type: 'number',
  })
  async getCount(): Promise<number> {
    return await this.service.count();
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener paciente por ID',
    description:
      'Obtiene un paciente específico con toda su información y datos del hospital',
  })
  @ApiResponse({
    status: 200,
    description: 'Paciente encontrado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Paciente no encontrado',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.Admin, Role.Medico)
  @Post()
  @ApiOperation({
    summary: 'Crear nuevo paciente',
    description:
      'Crea un nuevo paciente en el sistema con toda su información personal y médica',
  })
  @ApiResponse({
    status: 201,
    description: 'Paciente creado exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreatePacienteDto) {
    return this.service.create(dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar paciente',
    description: 'Actualiza los datos de un paciente existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Paciente actualizado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Paciente no encontrado',
  })
  update(@Param('id') id: string, @Body() dto: UpdatePacienteDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar paciente',
    description: 'Elimina un paciente del sistema de forma permanente',
  })
  @ApiResponse({
    status: 200,
    description: 'Paciente eliminado exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Paciente no encontrado',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
