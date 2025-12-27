import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from '../Clientes/cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';
import { Auto } from './auto.entity';
import { AutoController } from './auto.controller';
import { AutoService } from './auto.service';
@Module({
  imports: [TypeOrmModule.forFeature([Cliente, Auto, OrdenTrabajo])],
  controllers: [AutoController],
  providers: [AutoService],
})
export class AutoModule {}
