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
import { PresupuestoService } from './presupuesto.service';
import {
  CreatePresupuestoDto,
  UpdatePresupuestoDto,
  GetPresupuestoQueryDto,
  PresupuestoResponseDto,
} from './presupuesto.dto';

@Controller('presupuestos')
export class PresupuestoController {
  constructor(private readonly presupuestoService: PresupuestoService) {}

  /* =========================
     CREATE
  ========================= */
  @Post()
  create(@Body() dto: CreatePresupuestoDto): Promise<PresupuestoResponseDto> {
    return this.presupuestoService.create(dto);
  }

  /* =========================
     GET ALL
  ========================= */
  @Get()
  findAll(
    @Query() query: GetPresupuestoQueryDto,
  ): Promise<PresupuestoResponseDto[]> {
    return this.presupuestoService.findAll(query);
  }

  /* =========================
     GET ONE
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<PresupuestoResponseDto> {
    return this.presupuestoService.findOne(id);
  }

  /* =========================
     UPDATE
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePresupuestoDto,
  ): Promise<PresupuestoResponseDto> {
    return this.presupuestoService.update(id, dto);
  }

  /* =========================
     DELETE
  ========================= */
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.presupuestoService.remove(id);
  }
}
