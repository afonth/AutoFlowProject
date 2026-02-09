import { IsString, IsOptional, IsNotEmpty, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

/* =========================
   CREATE
========================= */
export class CreatePiezaDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsString()
  @IsNotEmpty()
  marca: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @Type(() => Number)
  @IsNumber()
  precio: number;
}

/* =========================
   UPDATE
========================= */
export class UpdatePiezaDto {
  @IsString()
  @IsOptional()
  codigo?: string;

  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsString()
  @IsNotEmpty()
  marca: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  precio?: number;
}

/* =========================
   QUERY
========================= */
export class GetPiezaQueryDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  codigo?: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @IsString()
  @IsNotEmpty()
  marca: string;
}

/* =========================
   RESPONSE
========================= */
export class PiezaResponseDto {
  id: string;
  codigo: string;
  nombre: string;
  descripcion: string;
  marca: string;
  categoria?: string;
  precio: number;
}
