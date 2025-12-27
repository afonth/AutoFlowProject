import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taller } from '../Talleres/taller.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';
import { Mecanico } from './mecanico.entity';
import { MecanicoController } from './mecanico.controller';
import { MecanicoService } from './mecanico.service';
@Module({
  imports: [TypeOrmModule.forFeature([Mecanico, Taller, OrdenTrabajo])],
  controllers: [MecanicoController],
  providers: [MecanicoService],
})
export class MecanicoModule {}
