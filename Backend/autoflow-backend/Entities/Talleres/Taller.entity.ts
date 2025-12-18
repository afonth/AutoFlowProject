import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Mecanico } from '../Mecanicos/Mecanico.entity';
import { Cliente } from '../Clientes/Cliente.entity';
import { OrdenTrabajo } from '../OrdenTrabajo/OrdenTrabajo.entity';

@Entity()
export class Taller {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column()
  direccion: string;

  @Column()
  telefono: string;

  @Column()
  email: string;

  @OneToMany(() => Mecanico, (m) => m.taller)
  mecanicos: Mecanico[];

  @OneToMany(() => Cliente, (c) => c.taller)
  clientes: Cliente[];

  @OneToMany(() => OrdenTrabajo, (ot) => ot.taller)
  ordenesTrabajo: OrdenTrabajo[];
}
