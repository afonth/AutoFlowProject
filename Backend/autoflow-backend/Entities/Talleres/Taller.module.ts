import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taller } from './Taller.entity';
import { Cliente } from '../Clientes/Cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/OrdenTrabajo.entity';
import { Mecanico } from 'Entities/Mecanicos/Mecanico.entity';
import { TallerController } from './Taller.controller';
import { TallerService } from './Taller.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([Taller, Cliente, Mecanico, OrdenTrabajo]),
  ],
  controllers: [TallerController],
  providers: [TallerService],
})
export class TallerModule {}
