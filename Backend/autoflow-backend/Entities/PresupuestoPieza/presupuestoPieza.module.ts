import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PresupuestoPieza } from './presupuestoPieza.entity';
import { Presupuesto } from '../Presupuesto/presupuesto.entity';
import { Pieza } from '../Piezas/pieza.entity';
import { PresupuestoPiezaController } from './presupuestoPieza.controller';
import { PresupuestoPiezaService } from './presupuestoPieza.service';

@Module({
  imports: [TypeOrmModule.forFeature([PresupuestoPieza, Presupuesto, Pieza])],
  controllers: [PresupuestoPiezaController],
  providers: [PresupuestoPiezaService],
  exports: [PresupuestoPiezaService],
})
export class PresupuestoPiezaModule {}
