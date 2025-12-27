import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';

import { OrdenesTrabajoService } from './ordenTrabajo.service';
import {
  CreateOrdenTrabajoDto,
  UpdateOrdenTrabajoDto,
  GetOrdenTrabajoQueryDto,
  OrdenTrabajoResponseDto,
} from './ordenTrabajo.dto';

@Controller('ordenes-trabajo')
export class OrdenesTrabajoController {
  constructor(private readonly ordenesService: OrdenesTrabajoService) {}

  /* =========================
     CREATE
     POST /ordenes-trabajo
  ========================= */
  @Post()
  create(@Body() dto: CreateOrdenTrabajoDto): Promise<OrdenTrabajoResponseDto> {
    return this.ordenesService.create(dto);
  }

  /* =========================
     GET ALL
     GET /ordenes-trabajo
  ========================= */
  @Get()
  findAll(
    @Query() query: GetOrdenTrabajoQueryDto,
  ): Promise<OrdenTrabajoResponseDto[]> {
    return this.ordenesService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /ordenes-trabajo/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<OrdenTrabajoResponseDto> {
    return this.ordenesService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /ordenes-trabajo/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateOrdenTrabajoDto,
  ): Promise<OrdenTrabajoResponseDto> {
    return this.ordenesService.update(id, dto);
  }
}
