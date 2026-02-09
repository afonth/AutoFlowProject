import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

import { Pieza } from 'Entities/Piezas/pieza.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';
import { TipoMovimiento } from '../../Enum/tipoMovimiento';
@Entity()
export class MovimientoStock {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Pieza)
  pieza: Pieza;

  @ManyToOne(() => Almacen)
  almacen: Almacen;

  @Column()
  cantidad: number;

  @Column({
    type: 'varchar',
    length: 20,
  })
  tipo: TipoMovimiento;

  @ManyToOne(() => OrdenTrabajo, { nullable: true })
  ordenTrabajo?: OrdenTrabajo;

  @Column({
    type: 'datetime2',
    default: () => 'SYSDATETIME()',
  })
  fecha: Date;

  @Column({ nullable: true })
  observacion?: string;
}
