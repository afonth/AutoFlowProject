import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenTrabajo } from './ordenTrabajo.entity';
import { Cliente } from '../Clientes/cliente.entity';
import { Auto } from '../Autos/auto.entity';
import { Mecanico } from '../Mecanicos/mecanico.entity';
import { Taller } from '../Talleres/taller.entity';
import { MovimientoStock } from '../MovimientoStock/movimientoStock.entity';
import { OrdenesTrabajoController } from './ordenTrabajo.controller';
import { OrdenesTrabajoService } from './ordenTrabajo.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OrdenTrabajo,
      Cliente,
      Auto,
      Mecanico,
      Taller,
      MovimientoStock,
    ]),
  ],
  controllers: [OrdenesTrabajoController],
  providers: [OrdenesTrabajoService],
})
export class OrdenTrabajoModule {}
