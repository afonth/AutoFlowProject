import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { PresupuestoPieza } from '../PresupuestoPieza/presupuestoPieza.entity';

@Entity()
export class Pieza {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  codigo: string;

  @Column()
  nombre: string;

  @Column()
  descripcion: string;

  @Column()
  marca: string;

  @Column({ nullable: true })
  categoria?: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio: number;

  @OneToMany(() => StockPieza, (sp) => sp.pieza)
  stocks: StockPieza[];

  @OneToMany(() => PresupuestoPieza, (pp) => pp.pieza)
  presupuestos: PresupuestoPieza[];
}
