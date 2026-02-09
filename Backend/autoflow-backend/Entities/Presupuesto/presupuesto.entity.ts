import { EstadoPresupuesto } from 'Enum/estadoPresupuesto';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { OrdenTrabajo } from '../OrdenTrabajo/ordenTrabajo.entity';
import { PresupuestoPieza } from '../PresupuestoPieza/presupuestoPieza.entity';

@Entity()
export class Presupuesto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => OrdenTrabajo)
  ordenTrabajo: OrdenTrabajo;

  @Column({
    type: 'varchar',
    length: 20,
  })
  estado: EstadoPresupuesto;

  @OneToMany(() => PresupuestoPieza, (pp) => pp.presupuesto, { cascade: true })
  piezas: PresupuestoPieza[];
}
