import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PiezaService } from './pieza.service';
import {
  CreatePiezaDto,
  UpdatePiezaDto,
  GetPiezaQueryDto,
  PiezaResponseDto,
} from './pieza.dto';
import type { Express } from 'express';

@Controller('piezas')
export class PiezaController {
  constructor(private readonly piezaService: PiezaService) {}

  /* =========================
     CREATE
  ========================= */
  @Post()
  create(@Body() dto: CreatePiezaDto): Promise<PiezaResponseDto> {
    return this.piezaService.create(dto);
  }

  /* =========================
      IMPORT FROM EXCEL
  ========================= */

  @Post('import-excel')
  @UseInterceptors(FileInterceptor('file'))
  async importExcel(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Debe enviar un archivo Excel');
    }

    return this.piezaService.importFromExcel(file);
  }

  /* =========================
     GET ALL
  ========================= */
  @Get()
  findAll(@Query() query: GetPiezaQueryDto): Promise<PiezaResponseDto[]> {
    return this.piezaService.findAll(query);
  }

  /* =========================
     GET ONE
  ========================= */
  @Get(':id')
  findOne(@Param('id') id: string): Promise<PiezaResponseDto> {
    return this.piezaService.findOne(id);
  }

  /* =========================
     UPDATE
  ========================= */
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePiezaDto,
  ): Promise<PiezaResponseDto> {
    return this.piezaService.update(id, dto);
  }

  /* =========================
     DELETE
  ========================= */
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.piezaService.remove(id);
  }
}
