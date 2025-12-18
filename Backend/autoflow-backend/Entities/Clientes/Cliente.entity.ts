import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { Auto } from '../Autos/Auto.entity';
import { Taller } from '../Talleres/Taller.entity';
import { OrdenTrabajo } from '../OrdenTrabajo/OrdenTrabajo.entity';

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column()
  apellido: string;

  @Column()
  telefono: string;

  @Column()
  email: string;

  @ManyToOne(() => Taller, (t) => t.mecanicos)
  taller: Taller;

  @OneToMany(() => Auto, (auto) => auto.cliente)
  autos: Auto[];

  @OneToMany(() => OrdenTrabajo, (ot) => ot.cliente)
  ordenesTrabajo: OrdenTrabajo[];
}
