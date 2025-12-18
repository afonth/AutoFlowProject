import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Cliente } from '../Clientes/Cliente.entity';
import { Auto } from '../Autos/Auto.entity';
import { Mecanico } from '../Mecanicos/Mecanico.entity';
import { EstadoOrdenTrabajo } from '../../Enum/estados';
import { Taller } from '../Talleres/Taller.entity';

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
    type: 'enum',
    enum: EstadoOrdenTrabajo,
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
}
