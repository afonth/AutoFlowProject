import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';
import { Auto } from '../Autos/auto.entity';
import { Taller } from 'Entities/Talleres/taller.entity';
import { ClienteController } from './cliente.controller';
import { ClienteService } from './cliente.service';
@Module({
  imports: [TypeOrmModule.forFeature([Cliente, Auto, OrdenTrabajo, Taller])],
  controllers: [ClienteController],
  providers: [ClienteService],
})
export class ClienteModule {}
