import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { MovimientoStockService } from './movimientoStock.service';
import {
  CreateMovimientoStockDto,
  GetMovimientoStockQueryDto,
  MovimientoStockResponseDto,
} from './movimientoStock.dto';

@Controller('movimientos-stock')
export class MovimientoStockController {
  constructor(private readonly movimientoService: MovimientoStockService) {}

  /* =========================
     CREATE
  ========================= */
  @Post()
  create(
    @Body() dto: CreateMovimientoStockDto,
  ): Promise<MovimientoStockResponseDto> {
    return this.movimientoService.create(dto);
  }

  /* =========================
     GET ALL
  ========================= */
  @Get()
  findAll(
    @Query() query: GetMovimientoStockQueryDto,
  ): Promise<MovimientoStockResponseDto[]> {
    return this.movimientoService.findAll(query);
  }
}
