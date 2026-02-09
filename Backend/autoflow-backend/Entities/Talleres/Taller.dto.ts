import { IsString, IsOptional } from 'class-validator';

/* CREATE */
export class CreateTallerDto {
  @IsString()
  nombre: string;

  @IsString()
  direccion: string;

  @IsString()
  telefono: string;

  @IsString()
  email: string;
}

/*UPDATE*/
export class UpdateTallerDto {
  @IsOptional()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  direccion: string;

  @IsOptional()
  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  email: string;
}

/*QUERY*/
export class GetTallerQueryDto {
  @IsOptional()
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  direccion: string;

  @IsOptional()
  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  email: string;
}

/*RESPONSE*/
export class TallerResponseDto {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;

  mecanicos: {
    id: string;
    nombre: string;
    especialidad: string;
  }[];

  clientes: {
    id: string;
    nombre: string;
    telefono: string;
    email: string;
  }[];

  ordenesTrabajo: {
    id: string;
    descripcion: string;
    presupuesto: number;
    estado: string;
  }[];

  almacenes?: {
    id: string;
    nombre: string;
    ubicacion?: string;
  }[];
}
