import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Cliente } from '../Clientes/cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';

@Entity()
export class Auto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  marca: string;

  @Column({ unique: true })
  matricula: string;

  @Column()
  modelo: string;

  @Column()
  anio: number;

  @ManyToOne(() => Cliente, (cliente) => cliente.autos, { nullable: false })
  cliente: Cliente;

  @OneToMany(() => OrdenTrabajo, (ot) => ot.auto)
  ordenesTrabajo: OrdenTrabajo[];
}
