import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taller } from './taller.entity';
import { Cliente } from '../Clientes/cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';
import { Mecanico } from 'Entities/Mecanicos/mecanico.entity';
import { TallerController } from './taller.controller';
import { TallerService } from './taller.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([Taller, Cliente, Mecanico, OrdenTrabajo]),
  ],
  controllers: [TallerController],
  providers: [TallerService],
})
export class TallerModule {}
