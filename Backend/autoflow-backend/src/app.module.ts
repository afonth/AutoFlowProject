import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AutoModule } from '../Entities/Autos/auto.module';
import { ClienteModule } from '../Entities/Clientes/cliente.module';
import { TallerModule } from '../Entities/Talleres/taller.module';
import { MecanicoModule } from '../Entities/Mecanicos/mecanico.module';
import { OrdenTrabajoModule } from '../Entities/OrdenTrabajo/ordenTrabajo.module';
import { AlmacenModule } from 'Entities/Almacen/almacen.module';
import { StockPiezasModule } from 'Entities/StockPiezas/stockPiezas.module';
import { PiezaModule } from 'Entities/Piezas/pieza.module';
import { PresupuestoPiezaModule } from 'Entities/PresupuestoPieza/presupuestoPieza.module';
import { PresupuestoModule } from 'Entities/Presupuesto/presupuesto.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'mssql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      //entities: [__dirname + '/**/*.entity{.ts,.js}'],
      autoLoadEntities: true,
      synchronize: true,
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    }),
    AutoModule,
    ClienteModule,
    TallerModule,
    MecanicoModule,
    OrdenTrabajoModule,
    AlmacenModule,
    StockPiezasModule,
    PiezaModule,
    PresupuestoPiezaModule,
    PresupuestoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
