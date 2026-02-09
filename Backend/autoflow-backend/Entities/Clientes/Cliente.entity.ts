import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { Auto } from '../Autos/auto.entity';
import { Taller } from '../Talleres/taller.entity';
import { OrdenTrabajo } from '../OrdenTrabajo/ordenTrabajo.entity';

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  CI: string;

  @Column()
  nombre: string;

  @Column()
  apellido: string;

  @Column()
  telefono: string;

  @Column()
  email: string;

  @ManyToOne(() => Taller, (t) => t.clientes)
  taller: Taller;

  @OneToMany(() => Auto, (auto) => auto.cliente)
  autos: Auto[];

  @OneToMany(() => OrdenTrabajo, (ot) => ot.cliente)
  ordenesTrabajo: OrdenTrabajo[];
}
