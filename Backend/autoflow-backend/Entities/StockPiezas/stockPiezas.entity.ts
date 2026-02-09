import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

import { Pieza } from '../Piezas/pieza.entity';
import { Almacen } from '../Almacen/almacen.entity';

@Entity()
export class StockPieza {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Pieza, (pieza) => pieza.stocks)
  pieza: Pieza;

  @ManyToOne(() => Almacen, (almacen) => almacen.stock)
  almacen: Almacen;

  @Column()
  cantidad: number;

  @Column({ type: 'date' })
  fechaActualizacion: string;
}
