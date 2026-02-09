import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { Pieza } from 'Entities/Piezas/pieza.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';

import { StockPiezasController } from './stockPiezas.controller';
import { StockPiezasService } from './stockPiezas.service';

@Module({
  imports: [TypeOrmModule.forFeature([StockPieza, Pieza, Almacen])],
  controllers: [StockPiezasController],
  providers: [StockPiezasService],
})
export class StockPiezasModule {}
