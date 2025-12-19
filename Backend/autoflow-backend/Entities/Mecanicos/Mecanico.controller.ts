import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';

import { MecanicoService } from './Mecanico.service';
import {
  CreateMecanicoDto,
  UpdateMecanicoDto,
  GetMecanicoQueryDto,
  MecanicoResponseDto,
} from './Mecanico.dto';

@Controller('mecanicos')
export class MecanicoController {
  constructor(private readonly mecanicoService: MecanicoService) {}
  /* =========================
     CREATE
     POST /mecanicos
  ========================= */
  @Post()
  create(@Body() dto: CreateMecanicoDto): Promise<MecanicoResponseDto> {
    return this.mecanicoService.create(dto);
  }

  /* =========================
     GET ALL
     GET /mecanicos
  ========================= */
  @Get()
  findAll(@Query() query: GetMecanicoQueryDto): Promise<MecanicoResponseDto[]> {
    return this.mecanicoService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /mecanicos/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<MecanicoResponseDto> {
    return this.mecanicoService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /mecanicos/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMecanicoDto,
  ): Promise<MecanicoResponseDto> {
    return this.mecanicoService.update(id, dto);
  }
}
