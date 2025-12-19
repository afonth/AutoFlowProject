import { IsString, IsOptional } from 'class-validator';

/* CREATE */
export class CreateMecanicoDto {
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
}

/* UPDATE */
export class UpdateMecanicoDto {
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

/* UPDATE */
export class GetMecanicoQueryDto {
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
  };
  ordenesTrabajo: {
    id: string;
    descripcion: string;
    presupuesto: number;
  }[];
}
