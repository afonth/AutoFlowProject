import { IsString, IsUUID, IsOptional, IsNotEmpty } from 'class-validator';

/* CREATE */
export class CreateAlmacenDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsOptional()
  ubicacion?: string;

  @IsUUID()
  @IsNotEmpty()
  tallerId: string;
}

/*UPDATE*/
export class UpdateAlmacenDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  ubicacion?: string;

  @IsUUID()
  @IsOptional()
  tallerId?: string;
}

/*QUERY*/
export class GetAlmacenQueryDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  ubicacion?: string;

  @IsUUID()
  @IsOptional()
  tallerId?: string;
}

/*RESPONSE*/
export class AlmacenResponseDto {
  id: string;
  nombre: string;
  ubicacion?: string;

  taller: {
    id: string;
    nombre: string;
  };

  stock: {
    id: string;
    piezaId: string;
    cantidad: number;
  }[];
}
