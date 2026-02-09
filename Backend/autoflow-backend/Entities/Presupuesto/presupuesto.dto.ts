import { IsUUID, IsOptional, IsEnum } from 'class-validator';
import { EstadoPresupuesto } from 'Enum/estadoPresupuesto';

/* =========================
   CREATE
========================= */
export class CreatePresupuestoDto {
  @IsUUID()
  ordenTrabajoId: string;
}

/* =========================
   UPDATE
========================= */
export class UpdatePresupuestoDto {
  @IsEnum(EstadoPresupuesto)
  @IsOptional()
  estado?: EstadoPresupuesto;
}

/* =========================
   QUERY
========================= */
export class GetPresupuestoQueryDto {
  @IsUUID()
  @IsOptional()
  ordenTrabajoId?: string;

  @IsEnum(EstadoPresupuesto)
  @IsOptional()
  estado?: EstadoPresupuesto;
}

/* =========================
   RESPONSE
========================= */
export class PresupuestoResponseDto {
  id: string;
  estado: EstadoPresupuesto;

  ordenTrabajo: {
    id: string;
  };

  piezas: {
    id: string;
    cantidad: number;
    precioUnitario: number;
    subtotal: number;
    pieza: {
      id: string;
      codigo: string;
      nombre: string;
    };
  }[];

  total: number;
}
