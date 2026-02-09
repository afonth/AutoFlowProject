import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Cliente } from '../Clientes/cliente.entity';
import { Auto } from '../Autos/auto.entity';
import { Mecanico } from '../Mecanicos/mecanico.entity';
import { EstadoOrdenTrabajo } from '../../Enum/estados';
import { Taller } from '../Talleres/taller.entity';
import { MovimientoStock } from '../MovimientoStock/movimientoStock.entity';

@Entity()
export class OrdenTrabajo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal')
  presupuesto: number;

  @Column()
  fechaEntrada: Date;

  @Column({ nullable: true })
  fechaReserva?: Date;

  @Column({ nullable: true })
  fechaEntrega?: Date;

  @Column({
    type: 'varchar',
    length: 20,
  })
  estado: EstadoOrdenTrabajo;

  @Column()
  descripcion: string;

  @ManyToOne(() => Taller, (t) => t.ordenesTrabajo, { nullable: false })
  taller: Taller;

  @ManyToOne(() => Cliente, (c) => c.ordenesTrabajo, { nullable: false })
  cliente: Cliente;

  @ManyToOne(() => Auto, (a) => a.ordenesTrabajo, { nullable: false })
  auto: Auto;

  @ManyToOne(() => Mecanico, (m) => m.ordenesTrabajo, { nullable: false })
  mecanico: Mecanico;

  @OneToMany(() => MovimientoStock, (ms) => ms.ordenTrabajo)
  movimientosStock?: MovimientoStock[];
}
