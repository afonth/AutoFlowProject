import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taller } from '../Talleres/Taller.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/OrdenTrabajo.entity';
import { Mecanico } from './Mecanico.entity';
import { MecanicoController } from './Mecanico.controller';
import { MecanicoService } from './Mecanico.service';
@Module({
  imports: [TypeOrmModule.forFeature([Mecanico, Taller, OrdenTrabajo])],
  controllers: [MecanicoController],
  providers: [MecanicoService],
})
export class MecanicoModule {}
