import { IsString, IsOptional } from 'class-validator';

/* CREATE */
export class CreateClienteDto {
  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsString()
  telefono: string;

  @IsString()
  email: string;
}

/* UPDATE */
export class UpdateClienteDto {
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

/* QUERY */
export class GetClienteQueryDto {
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
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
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
