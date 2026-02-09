import {
  IsUUID,
  IsString,
  IsNumber,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { EstadoOrdenTrabajo } from '../../Enum/estados';

/* CREATE */
export class CreateOrdenTrabajoDto {
  @IsUUID()
  tallerId: string;

  @IsUUID()
  clienteId: string;

  @IsUUID()
  autoId: string;

  @IsUUID()
  mecanicoId: string;

  @IsString()
  descripcion: string;

  @IsNumber()
  presupuesto: number;

  @IsOptional()
  @IsString()
  fechaReserva?: string;
}

/* UPDATE */
export class UpdateOrdenTrabajoDto {
  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  presupuesto?: number;

  @IsOptional()
  @IsEnum(EstadoOrdenTrabajo)
  estado?: EstadoOrdenTrabajo;

  @IsOptional()
  @IsUUID()
  mecanicoId?: string;
}

/* QUERY */
export class GetOrdenTrabajoQueryDto {
  @IsOptional()
  @IsEnum(EstadoOrdenTrabajo)
  estado?: EstadoOrdenTrabajo;

  @IsOptional()
  @IsUUID()
  mecanicoId?: string;

  @IsOptional()
  @IsUUID()
  clienteId?: string;

  @IsOptional()
  @IsUUID()
  tallerId?: string;
}

/* RESPONSE */
export class OrdenTrabajoResponseDto {
  id: string;
  estado: EstadoOrdenTrabajo;
  presupuesto: number;

  descripcion: string;

  cliente: {
    id: string;
    nombre: string;
    apellido: string;
  };

  auto: {
    id: string;
    marca: string;
    modelo: string;
    anio: number;
  };

  mecanico: {
    id: string;
    nombre: string;
    apellido: string;
  };

  movimientosStock?: {
    id: string;
    cantidad: number;
    tipo: string;
    pieza: {
      id: string;
      nombre: string;
      codigo: string;
    };
    fecha: Date;
    observacion?: string;
  }[];
}
