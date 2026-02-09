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
import { PresupuestoPiezaService } from './presupuestoPieza.service';
import {
  CreatePresupuestoPiezaDto,
  UpdatePresupuestoPiezaDto,
  GetPresupuestoPiezaQueryDto,
  PresupuestoPiezaResponseDto,
} from './presupuestoPieza.dto';

@Controller('presupuesto-piezas')
export class PresupuestoPiezaController {
  constructor(
    private readonly presupuestoPiezaService: PresupuestoPiezaService,
  ) {}

  /* =========================
     CREATE
  ========================= */
  @Post()
  create(
    @Body() dto: CreatePresupuestoPiezaDto,
  ): Promise<PresupuestoPiezaResponseDto> {
    return this.presupuestoPiezaService.create(dto);
  }

  /* =========================
     GET ALL
  ========================= */
  @Get()
  findAll(
    @Query() query: GetPresupuestoPiezaQueryDto,
  ): Promise<PresupuestoPiezaResponseDto[]> {
    return this.presupuestoPiezaService.findAll(query);
  }

  /* =========================
     GET ONE
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<PresupuestoPiezaResponseDto> {
    return this.presupuestoPiezaService.findOne(id);
  }

  /* =========================
     UPDATE
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePresupuestoPiezaDto,
  ): Promise<PresupuestoPiezaResponseDto> {
    return this.presupuestoPiezaService.update(id, dto);
  }

  /* =========================
     DELETE
  ========================= */
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.presupuestoPiezaService.remove(id);
  }
}
