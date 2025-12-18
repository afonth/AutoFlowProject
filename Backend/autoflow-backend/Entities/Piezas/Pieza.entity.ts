import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Pieza {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  nombre: string;
  @Column()
  descripcion: string;
  @Column()
  precio?: number;
  @Column()
  stock?: number;
}
