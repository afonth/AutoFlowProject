import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';
import { Pieza } from 'Entities/Piezas/pieza.entity';

import {
  CreateStockPiezasDto,
  UpdateStockPiezasDto,
  GetStockPiezasQueryDto,
  StockPiezasResponseDto,
} from './stockPiezas.dto';

@Injectable()
export class StockPiezasService {
  constructor(
    @InjectRepository(StockPieza)
    private readonly stockRepo: Repository<StockPieza>,

    @InjectRepository(Almacen)
    private readonly almacenRepo: Repository<Almacen>,

    @InjectRepository(Pieza)
    private readonly piezaRepo: Repository<Pieza>,
  ) {}

  /* =========================
     CREATE
  ========================= */
  async create(dto: CreateStockPiezasDto): Promise<StockPiezasResponseDto> {
    const almacen = await this.almacenRepo.findOne({
      where: { id: dto.almacenId },
    });
    if (!almacen) throw new NotFoundException('Almacén no encontrado');

    const pieza = await this.piezaRepo.findOne({
      where: { id: dto.piezaId },
    });
    if (!pieza) throw new NotFoundException('Pieza no encontrada');

    // 🔒 Regla: evitar duplicar stock para misma pieza + almacén
    const existente = await this.stockRepo.findOne({
      where: {
        almacen: { id: almacen.id },
        pieza: { id: pieza.id },
      },
    });

    if (existente) {
      throw new BadRequestException(
        'Ya existe stock para esta pieza en el almacén',
      );
    }

    const stock = this.stockRepo.create({
      cantidad: dto.cantidad,
      fechaActualizacion:
        dto.fechaActualizacion ?? new Date().toISOString().slice(0, 10),
      almacen,
      pieza,
    });

    const saved = await this.stockRepo.save(stock);
    return this.toResponseDto(saved);
  }

  /* =========================
     FIND ALL
  ========================= */
  async findAll(
    query: GetStockPiezasQueryDto,
  ): Promise<StockPiezasResponseDto[]> {
    const qb = this.stockRepo
      .createQueryBuilder('stock')
      .leftJoinAndSelect('stock.almacen', 'almacen')
      .leftJoinAndSelect('stock.pieza', 'pieza');

    if (query.almacenId) {
      qb.andWhere('almacen.id = :almacenId', {
        almacenId: query.almacenId,
      });
    }

    if (query.piezaId) {
      qb.andWhere('pieza.id = :piezaId', {
        piezaId: query.piezaId,
      });
    }

    if (query.fechaActualizacion) {
      qb.andWhere('stock.fechaActualizacion = :fecha', {
        fecha: query.fechaActualizacion,
      });
    }

    const stocks = await qb.getMany();
    return stocks.map((s) => this.toResponseDto(s));
  }

  /* =========================
     FIND ONE
  ========================= */
  async findOne(id: string): Promise<StockPiezasResponseDto> {
    const stock = await this.stockRepo.findOne({
      where: { id },
      relations: ['almacen', 'pieza'],
    });

    if (!stock) {
      throw new NotFoundException('Stock de pieza no encontrado');
    }

    return this.toResponseDto(stock);
  }

  /* =========================
     UPDATE
  ========================= */
  async update(
    id: string,
    dto: UpdateStockPiezasDto,
  ): Promise<StockPiezasResponseDto> {
    const stock = await this.stockRepo.findOne({
      where: { id },
      relations: ['almacen', 'pieza'],
    });

    if (!stock) {
      throw new NotFoundException('Stock de pieza no encontrado');
    }

    if (dto.cantidad !== undefined) {
      if (dto.cantidad < 0) {
        throw new BadRequestException('La cantidad no puede ser negativa');
      }
      stock.cantidad = dto.cantidad;
    }

    if (dto.fechaActualizacion !== undefined) {
      stock.fechaActualizacion = dto.fechaActualizacion;
    }

    if (dto.almacenId && dto.almacenId !== stock.almacen.id) {
      const nuevoAlmacen = await this.almacenRepo.findOne({
        where: { id: dto.almacenId },
      });
      if (!nuevoAlmacen) {
        throw new NotFoundException('Almacén no encontrado');
      }
      stock.almacen = nuevoAlmacen;
    }

    if (dto.piezaId && dto.piezaId !== stock.pieza.id) {
      const nuevaPieza = await this.piezaRepo.findOne({
        where: { id: dto.piezaId },
      });
      if (!nuevaPieza) {
        throw new NotFoundException('Pieza no encontrada');
      }
      stock.pieza = nuevaPieza;
    }

    const saved = await this.stockRepo.save(stock);
    return this.toResponseDto(saved);
  }

  /* =========================
     DELETE
  ========================= */
  async remove(id: string): Promise<void> {
    const stock = await this.stockRepo.findOne({
      where: { id },
    });

    if (!stock) {
      throw new NotFoundException('Stock de pieza no encontrado');
    }

    await this.stockRepo.remove(stock);
  }

  /* =========================
     MAPPER
  ========================= */
  private toResponseDto(stock: StockPieza): StockPiezasResponseDto {
    return {
      id: stock.id,
      cantidad: stock.cantidad,
      fechaActualizacion: stock.fechaActualizacion,

      almacen: {
        id: stock.almacen.id,
        nombre: stock.almacen.nombre,
      },

      pieza: {
        id: stock.pieza.id,
        codigo: stock.pieza.codigo,
        nombre: stock.pieza.nombre,
        descripcion: stock.pieza.descripcion,
        marca: stock.pieza.marca,
        categoria: stock.pieza.categoria,
        precio: stock.pieza.precio,
      },
    };
  }
}
