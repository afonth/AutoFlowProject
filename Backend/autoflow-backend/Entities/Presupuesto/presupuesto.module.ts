import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Presupuesto } from './presupuesto.entity';
import { OrdenTrabajo } from '../OrdenTrabajo/ordenTrabajo.entity';
import { PresupuestoPieza } from '../PresupuestoPieza/presupuestoPieza.entity';
import { PresupuestoController } from './presupuesto.controller';
import { PresupuestoService } from './presupuesto.service';
import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { MovimientoStock } from 'Entities/MovimientoStock/movimientoStock.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Presupuesto,
      OrdenTrabajo,
      PresupuestoPieza,
      StockPieza,
      MovimientoStock,
      Almacen,
    ]),
  ],
  controllers: [PresupuestoController],
  providers: [PresupuestoService],
  exports: [PresupuestoService],
})
export class PresupuestoModule {}
