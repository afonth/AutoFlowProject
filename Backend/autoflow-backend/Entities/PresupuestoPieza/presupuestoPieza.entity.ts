import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

import { Presupuesto } from '../Presupuesto/presupuesto.entity';
import { Pieza } from '../Piezas/pieza.entity';

@Entity()
export class PresupuestoPieza {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Presupuesto, (p) => p.piezas)
  presupuesto: Presupuesto;

  @ManyToOne(() => Pieza, (p) => p.presupuestos)
  pieza: Pieza;

  @Column()
  cantidad: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precioUnitario: number;
}
