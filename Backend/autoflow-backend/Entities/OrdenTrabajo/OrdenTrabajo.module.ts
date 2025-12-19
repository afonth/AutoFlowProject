import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdenTrabajo } from './OrdenTrabajo.entity';
import { Cliente } from '../Clientes/Cliente.entity';
import { Auto } from '../Autos/Auto.entity';
import { Mecanico } from '../Mecanicos/Mecanico.entity';
import { Taller } from '../Talleres/Taller.entity';
import { OrdenesTrabajoController } from './OrdenTrabajo.controller';
import { OrdenesTrabajoService } from './OrdenTrabajo.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([OrdenTrabajo, Cliente, Auto, Mecanico, Taller]),
  ],
  controllers: [OrdenesTrabajoController],
  providers: [OrdenesTrabajoService],
})
export class OrdenTrabajoModule {}
