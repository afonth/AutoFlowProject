import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { OrdenTrabajo } from '../OrdenTrabajo/ordenTrabajo.entity';
import { Taller } from '../Talleres/taller.entity';

@Entity()
export class Mecanico {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  CI: string;

  @Column()
  nombre: string;

  @Column()
  apellido: string;

  @Column()
  categoria: string;

  @Column()
  telefono: string;

  @Column()
  email: string;

  @Column()
  rol: string;

  @ManyToOne(() => Taller, (t) => t.mecanicos)
  taller: Taller;

  @OneToMany(() => OrdenTrabajo, (ot) => ot.mecanico)
  ordenesTrabajo: OrdenTrabajo[];
}
