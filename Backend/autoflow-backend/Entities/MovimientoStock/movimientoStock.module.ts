import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MovimientoStock } from './movimientoStock.entity';
import { Pieza } from 'Entities/Piezas/pieza.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';
import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';

import { MovimientoStockController } from './movimientoStock.controller';
import { MovimientoStockService } from './movimientoStock.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MovimientoStock,
      Pieza,
      Almacen,
      StockPieza,
      OrdenTrabajo,
    ]),
  ],
  controllers: [MovimientoStockController],
  providers: [MovimientoStockService],
})
export class MovimientoStockModule {}
