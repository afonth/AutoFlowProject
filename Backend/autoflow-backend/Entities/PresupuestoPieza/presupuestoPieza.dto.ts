import { IsUUID, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

/* =========================
   CREATE
========================= */
export class CreatePresupuestoPiezaDto {
  @IsUUID()
  @IsNotEmpty()
  presupuestoId: string;

  @IsUUID()
  @IsNotEmpty()
  piezaId: string;

  @Type(() => Number)
  @IsNumber()
  cantidad: number;

  @Type(() => Number)
  @IsNumber()
  precioUnitario: number;
}

/* =========================
   UPDATE
========================= */
export class UpdatePresupuestoPiezaDto {
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  cantidad?: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  precioUnitario?: number;
}

/* =========================
   QUERY
========================= */
export class GetPresupuestoPiezaQueryDto {
  @IsUUID()
  @IsOptional()
  presupuestoId?: string;

  @IsUUID()
  @IsOptional()
  piezaId?: string;
}

/* =========================
   RESPONSE
========================= */
export class PresupuestoPiezaResponseDto {
  id: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;

  pieza: {
    id: string;
    codigo: string;
    nombre: string;
    marca: string;
    descripcion: string;
    categoria?: string;
    precio: number;
  };

  presupuesto: {
    id: string;
  };
}
