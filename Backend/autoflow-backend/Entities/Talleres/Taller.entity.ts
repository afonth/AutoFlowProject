import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Mecanico } from '../Mecanicos/mecanico.entity';
import { Cliente } from '../Clientes/cliente.entity';
import { OrdenTrabajo } from '../OrdenTrabajo/ordenTrabajo.entity';
import { Almacen } from '../Almacen/almacen.entity';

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

  @OneToMany(() => Almacen, (almacen) => almacen.taller)
  almacenes?: Almacen[];
}
