import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';

import { StockPiezasService } from './stockPiezas.service';
import {
  CreateStockPiezasDto,
  UpdateStockPiezasDto,
  GetStockPiezasQueryDto,
  StockPiezasResponseDto,
} from './stockPiezas.dto';

@Controller('stock-piezas')
export class StockPiezasController {
  constructor(private readonly stockPiezasService: StockPiezasService) {}

  /* =========================
     CREATE
     POST /stock-piezas
  ========================= */
  @Post()
  create(@Body() dto: CreateStockPiezasDto): Promise<StockPiezasResponseDto> {
    return this.stockPiezasService.create(dto);
  }

  /* =========================
     GET ALL
     GET /stock-piezas
     (opcional ?almacenId=&piezaId=&fechaActualizacion=)
  ========================= */
  @Get()
  findAll(
    @Query() query: GetStockPiezasQueryDto,
  ): Promise<StockPiezasResponseDto[]> {
    return this.stockPiezasService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /stock-piezas/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<StockPiezasResponseDto> {
    return this.stockPiezasService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /stock-piezas/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateStockPiezasDto,
  ): Promise<StockPiezasResponseDto> {
    return this.stockPiezasService.update(id, dto);
  }

  /* =========================
     DELETE
     DELETE /stock-piezas/:id
  ========================= */
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.stockPiezasService.remove(id);
  }
}
