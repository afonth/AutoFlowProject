import {
  IsString,
  IsUUID,
  IsOptional,
  IsNotEmpty,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
/* CREATE */
export class CreateStockPiezasDto {
  @Type(() => Number)
  @IsNumber()
  cantidad: number;

  @IsString()
  @IsOptional()
  fechaActualizacion: string;

  @IsUUID()
  @IsNotEmpty()
  almacenId: string;

  @IsUUID()
  @IsNotEmpty()
  piezaId: string;
}

/*UPDATE*/
export class UpdateStockPiezasDto {
  @IsOptional()
  @IsNumber()
  cantidad: number;

  @IsString()
  @IsOptional()
  fechaActualizacion: string;

  @IsUUID()
  @IsOptional()
  almacenId?: string;

  @IsUUID()
  @IsOptional()
  piezaId: string;
}

/*QUERY*/
export class GetStockPiezasQueryDto {
  @IsNumber()
  @IsOptional()
  cantidad: number;

  @IsString()
  @IsOptional()
  fechaActualizacion: string;

  @IsUUID()
  @IsOptional()
  almacenId?: string;

  @IsUUID()
  @IsOptional()
  piezaId?: string;
}

/*RESPONSE*/
export class StockPiezasResponseDto {
  id: string;
  cantidad: number;
  fechaActualizacion: string;

  almacen: {
    id: string;
    nombre: string;
  };

  pieza: {
    id: string;
    codigo: string;
    nombre: string;
    descripcion: string;
    marca: string;
    categoria?: string;
    precio: number;
  };
}
