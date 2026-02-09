import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taller } from '../Talleres/taller.entity';
import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { Almacen } from './almacen.entity';
import { AlmacenController } from './almacen.controller';
import { AlmacenService } from './almacen.service';
@Module({
  imports: [TypeOrmModule.forFeature([Taller, Almacen, StockPieza])],
  controllers: [AlmacenController],
  providers: [AlmacenService],
})
export class AlmacenModule {}
