import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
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
import { JwtAuthGuard } from '../../auth/presentation/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/presentation/guards/roles.guard';
import { CreateMedidaDto } from '../application/dto/create-medida.dto';
import { UpdateMedidaDto } from '../application/dto/update-medida.dto';
import { MedidaService } from '../application/medida.service';

@ApiBearerAuth()
@ApiTags('medidas')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('medidas')
export class MedidaController {
  constructor(private readonly service: MedidaService) {}

  @Roles(Role.Admin, Role.Medico)
  @Get()
  @ApiOperation({
    summary: 'Obtener todas las medidas',
    description:
      'Obtiene todas las medidas de sensores registradas en el sistema',
  })
  @ApiResponse({
    status: 200,
    description: 'Listado de medidas obtenido exitosamente',
  })
  findAll() {
    return this.service.findAll();
  }

  @Roles(Role.Admin, Role.Medico)
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener medida por ID',
    description:
      'Obtiene una medida específica con todos sus datos de sensores',
  })
  @ApiResponse({
    status: 200,
    description: 'Medida encontrada exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Medida no encontrada',
  })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.Mobile)
  @Post()
  @ApiOperation({
    summary: 'Registrar nueva medida',
    description:
      'Registra una nueva medida de sensores asociada a una sesión de corsé (endpoint para dispositivos móviles)',
  })
  @ApiResponse({
    status: 201,
    description: 'Medida creada exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Datos de entrada inválidos',
  })
  create(@Body() dto: CreateMedidaDto) {
    return this.service.create(dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar medida',
    description: 'Actualiza los datos de una medida existente',
  })
  @ApiResponse({
    status: 200,
    description: 'Medida actualizada exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Medida no encontrada',
  })
  update(@Param('id') id: string, @Body() dto: UpdateMedidaDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.Admin, Role.Medico)
  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar medida',
    description: 'Elimina una medida del sistema de forma permanente',
  })
  @ApiResponse({
    status: 200,
    description: 'Medida eliminada exitosamente',
  })
  @ApiResponse({
    status: 404,
    description: 'Medida no encontrada',
  })
  remove(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
