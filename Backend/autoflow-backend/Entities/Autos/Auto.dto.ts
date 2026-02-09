import { IsString, IsUUID, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

/* CREATE */
export class CreateAutoDto {
  @IsString()
  marca: string;

  @IsString()
  matricula: string;

  @IsUUID()
  clienteId: string;

  @IsUUID()
  ordenTrabajoId: string;

  @IsString()
  modelo: string;

  @IsNumber()
  anio: number;
}

/*UPDATE*/
export class UpdateAutoDto {
  @IsOptional()
  @IsString()
  marca: string;

  @IsOptional()
  @IsString()
  matricula: string;

  @IsOptional()
  @IsString()
  modelo: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  anio: number;

  @IsOptional()
  @IsUUID()
  clienteId: string;
}

/*QUERY*/
export class GetAutoQueryDto {
  @IsOptional()
  @IsString()
  marca: string;

  @IsOptional()
  @IsString()
  matricula: string;

  @IsOptional()
  @IsUUID()
  clienteId: string;

  @IsOptional()
  @IsString()
  modelo: string;

  @IsOptional()
  @IsNumber()
  anio: number;
}

/*RESPONSE*/
export class AutoResponseDto {
  id: string;
  marca: string;
  matricula: string;
  modelo: string;
  anio: number;

  cliente: {
    id: string;
    CI: string;
    nombre: string;
    apellido: string;
    telefono: string;
    email: string;
  };

  ordenesTrabajo: {
    id: string;
    descripcion: string;
    presupuesto: number;
    estado: string;
  }[];
}
