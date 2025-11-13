import { ApiProperty } from '@nestjs/swagger';

export class SesionResultadoDto {
  @ApiProperty({ description: 'ID de la sesión' })
  sesionId: string;

  @ApiProperty({ description: 'Código de la sesión' })
  sesionCod: number;

  @ApiProperty({ description: 'Fecha de la sesión' })
  fecha: Date;

  @ApiProperty({ description: 'Información del paciente' })
  paciente: {
    id: string;
    codigo: number;
    alias: string;
    nombre?: string;
    apellidos?: string;
  };

  @ApiProperty({ description: 'Información del corsé' })
  corse: {
    id: string;
    codigo: number;
    alias: string;
    tipo?: string;
  };
}

export class SesionesResponseDto {
  @ApiProperty({ description: 'Total de sesiones encontradas' })
  total: number;

  @ApiProperty({ description: 'Página actual' })
  pagina: number;

  @ApiProperty({ description: 'Límite de resultados por página' })
  limite: number;

  @ApiProperty({ description: 'Total de páginas' })
  totalPaginas: number;

  @ApiProperty({
    description: 'Lista de sesiones encontradas',
    type: [SesionResultadoDto],
  })
  sesiones: SesionResultadoDto[];

  @ApiProperty({ description: 'Filtros aplicados en la consulta' })
  filtrosAplicados: any;
}
