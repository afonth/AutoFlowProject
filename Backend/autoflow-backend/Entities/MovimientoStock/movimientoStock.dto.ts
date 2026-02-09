import {
  IsUUID,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { TipoMovimiento } from '../../Enum/tipoMovimiento';

/* =========================
   CREATE
========================= */
export class CreateMovimientoStockDto {
  @IsUUID()
  piezaId: string;

  @IsUUID()
  almacenId: string;

  @IsNumber()
  @Min(1)
  cantidad: number;

  @IsEnum(TipoMovimiento)
  tipo: TipoMovimiento;

  @IsUUID()
  @IsOptional()
  ordenTrabajoId?: string;

  @IsString()
  @IsOptional()
  observacion?: string;
}

/* =========================
   QUERY
========================= */
export class GetMovimientoStockQueryDto {
  @IsUUID()
  @IsOptional()
  piezaId?: string;

  @IsUUID()
  @IsOptional()
  almacenId?: string;

  @IsEnum(TipoMovimiento)
  @IsOptional()
  tipo?: TipoMovimiento;
}

/* =========================
   RESPONSE
========================= */
export class MovimientoStockResponseDto {
  id: string;
  tipo: TipoMovimiento;
  cantidad: number;
  fecha: Date;
  observacion?: string;

  pieza: {
    id: string;
    codigo: string;
    nombre: string;
  };

  almacen: {
    id: string;
    nombre: string;
  };

  ordenTrabajo?: {
    id: string;
  };
}
