import { IsString, IsOptional, IsUUID } from 'class-validator';

/* CREATE */
export class CreateClienteDto {
  @IsString()
  CI: string;

  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsString()
  telefono: string;

  @IsString()
  email: string;

  @IsOptional()
  @IsUUID()
  tallerId: string;
}

/* UPDATE */
export class UpdateClienteDto {
  @IsOptional()
  @IsString()
  CI: string;

  @IsOptional()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  apellido: string;

  @IsOptional()
  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  email: string;

  @IsOptional()
  @IsUUID()
  tallerId: string;
}

/* QUERY */
export class GetClienteQueryDto {
  @IsOptional()
  @IsString()
  CI: string;

  @IsOptional()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  apellido: string;

  @IsOptional()
  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  email: string;
}

/*RESPONSE*/
export class ClienteResponseDto {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  taller: {
    id: string;
    nombre: string;
  } | null;
  autos: {
    id: string;
    marca: string;
    modelo: string;
    anio: number;
  }[];
  ordenesTrabajo: {
    id: string;
    descripcion: string;
    presupuesto: number;
  }[];
}
