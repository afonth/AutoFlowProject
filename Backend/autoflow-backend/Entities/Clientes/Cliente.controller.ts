import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';

import { ClienteService } from './Cliente.service';
import {
  CreateClienteDto,
  UpdateClienteDto,
  GetClienteQueryDto,
  ClienteResponseDto,
} from './Cliente.dto';

@Controller('clientes')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  /* =========================
     CREATE
     POST /clientes
  ========================= */
  @Post()
  create(@Body() dto: CreateClienteDto): Promise<ClienteResponseDto> {
    return this.clienteService.create(dto);
  }

  /* =========================
     GET ALL
     GET /clientes
  ========================= */
  @Get()
  findAll(@Query() query: GetClienteQueryDto): Promise<ClienteResponseDto[]> {
    return this.clienteService.findAll(query);
  }

  /* =========================
     GET ONE
     GET /clientes/:id
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<ClienteResponseDto> {
    return this.clienteService.findOne(id);
  }

  /* =========================
     UPDATE
     PUT /clientes/:id
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateClienteDto,
  ): Promise<ClienteResponseDto> {
    return this.clienteService.update(id, dto);
  }
}
