import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AutoModule } from 'Entities/Autos/Auto.module';
import { ClienteModule } from 'Entities/Clientes/Cliente.module';
import { OrdenTrabajoModule } from 'Entities/OrdenTrabajo/OrdenTrabajo.module';
import { MecanicoModule } from 'Entities/Mecanicos/Mecanico.module';
import { TallerModule } from 'Entities/Talleres/Taller.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'mssql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      //autoLoadEntities: true,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    }),

    AutoModule,
    ClienteModule,
    OrdenTrabajoModule,
    MecanicoModule,
    TallerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
