import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';

import { TallerService } from './Taller.service';
import {
  CreateTallerDto,
  UpdateTallerDto,
  GetTallerQueryDto,
  TallerResponseDto,
} from './Taller.dto';

@Controller('talleres')
export class TallerController {
  constructor(private readonly tallerService: TallerService) {}

  /* =========================
     CREATE
     POST /talleres
  ========================= */
  @Post()
  create(@Body() dto: CreateTallerDto): Promise<TallerResponseDto> {
    return this.tallerService.create(dto);
  }

  /* =========================
     GET ALL
     GET /talleres
  ========================= */
  @Get()
  findAll(@Query() query: GetTallerQueryDto): Promise<TallerResponseDto[]> {
    return this.tallerService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /talleres/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<TallerResponseDto> {
    return this.tallerService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /talleres/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateTallerDto,
  ): Promise<TallerResponseDto> {
    return this.tallerService.update(id, dto);
  }
}
