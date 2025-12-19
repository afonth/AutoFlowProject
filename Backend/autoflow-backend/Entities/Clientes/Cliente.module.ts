import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from '../Clientes/Cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/OrdenTrabajo.entity';
import { Auto } from '../Autos/Auto.entity';
import { Taller } from 'Entities/Talleres/Taller.entity';
import { ClienteController } from './Cliente.controller';
import { ClienteService } from './Cliente.service';
@Module({
  imports: [TypeOrmModule.forFeature([Cliente, Auto, OrdenTrabajo, Taller])],
  controllers: [ClienteController],
  providers: [ClienteService],
})
export class ClienteModule {}
