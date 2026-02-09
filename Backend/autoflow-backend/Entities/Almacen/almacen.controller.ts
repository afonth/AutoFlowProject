import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';

import { AlmacenService } from './almacen.service';
import {
  CreateAlmacenDto,
  UpdateAlmacenDto,
  GetAlmacenQueryDto,
  AlmacenResponseDto,
} from './almacen.dto';

@Controller('almacenes')
export class AlmacenController {
  constructor(private readonly almacenService: AlmacenService) {}

  /* =========================
     CREATE
     POST /almacenes
  ========================= */
  @Post()
  create(@Body() dto: CreateAlmacenDto): Promise<AlmacenResponseDto> {
    return this.almacenService.create(dto);
  }

  /* =========================
     GET ALL
     GET /almacenes
     (opcional ?tallerId=)
  ========================= */
  @Get()
  findAll(@Query() query: GetAlmacenQueryDto): Promise<AlmacenResponseDto[]> {
    return this.almacenService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /almacenes/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<AlmacenResponseDto> {
    return this.almacenService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /almacenes/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAlmacenDto,
  ): Promise<AlmacenResponseDto> {
    return this.almacenService.update(id, dto);
  }
}
