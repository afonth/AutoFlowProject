import { IsString, IsOptional } from 'class-validator';

/* CREATE */
export class CreateMecanicoDto {
  @IsString()
  CI: string;

  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsString()
  categoria: string;

  @IsString()
  telefono: string;

  @IsString()
  email: string;

  @IsString()
  rol: string;

  @IsString()
  tallerId: string;
}

/* UPDATE */
export class UpdateMecanicoDto {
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
  categoria: string;

  @IsOptional()
  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  email: string;

  @IsOptional()
  @IsString()
  rol: string;

  @IsOptional()
  @IsString()
  tallerId: string;
}

/* QUERY */
export class GetMecanicoQueryDto {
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
  categoria: string;

  @IsOptional()
  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  email: string;

  @IsOptional()
  @IsString()
  rol: string;
}

/*RESPONSE*/
export class MecanicoResponseDto {
  id: string;
  CI: string;
  nombre: string;
  apellido: string;
  categoria: string;
  telefono: string;
  email: string;
  rol: string;
  taller: {
    id: string;
    nombre: string;
    direccion: string;
    telefono: string;
    email: string;
  } | null;
  ordenesTrabajo: {
    id: string;
    descripcion: string;
    presupuesto: number;
  }[];
}
