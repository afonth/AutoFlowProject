import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from '../Clientes/Cliente.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/OrdenTrabajo.entity';
import { Auto } from '../Autos/Auto.entity';
import { AutoController } from './Auto.controller';
import { AutoService } from './Auto.service';
@Module({
  imports: [TypeOrmModule.forFeature([Cliente, Auto, OrdenTrabajo])],
  controllers: [AutoController],
  providers: [AutoService],
})
export class AutoModule {}
