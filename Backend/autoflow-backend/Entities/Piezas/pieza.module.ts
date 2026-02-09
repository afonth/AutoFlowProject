import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pieza } from './pieza.entity';
import { PiezaController } from './pieza.controller';
import { PiezaService } from './pieza.service';

@Module({
  imports: [TypeOrmModule.forFeature([Pieza])],
  controllers: [PiezaController],
  providers: [PiezaService],
  exports: [PiezaService],
})
export class PiezaModule {}
