import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';

import { AutoService } from './auto.service';
import {
  CreateAutoDto,
  UpdateAutoDto,
  GetAutoQueryDto,
  AutoResponseDto,
} from './auto.dto';

@Controller('autos')
export class AutoController {
  constructor(private readonly autoService: AutoService) {}

  /* =========================
     CREATE
     POST /autos
  ========================= */
  @Post()
  create(@Body() dto: CreateAutoDto): Promise<AutoResponseDto> {
    return this.autoService.create(dto);
  }

  /* =========================
     GET ALL
     GET /autos
  ========================= */
  @Get()
  findAll(@Query() query: GetAutoQueryDto): Promise<AutoResponseDto[]> {
    return this.autoService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /autos/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<AutoResponseDto> {
    return this.autoService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /autos/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAutoDto,
  ): Promise<AutoResponseDto> {
    return this.autoService.update(id, dto);
  }
}
