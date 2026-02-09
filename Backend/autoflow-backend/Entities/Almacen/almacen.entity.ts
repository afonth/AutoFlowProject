import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { Taller } from 'Entities/Talleres/taller.entity';

@Entity()
export class Almacen {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string; // Inbox, Depósito Central, etc.

  @Column({ nullable: true })
  ubicacion?: string;

  @OneToMany(() => StockPieza, (sp) => sp.almacen)
  stock: StockPieza[];

  @ManyToOne(() => Taller, (taller) => taller.almacenes, { nullable: false })
  taller: Taller;
}
