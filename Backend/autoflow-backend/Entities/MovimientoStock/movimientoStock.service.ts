import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MovimientoStock } from './movimientoStock.entity';
import { Pieza } from 'Entities/Piezas/pieza.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';
import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';

import {
  CreateMovimientoStockDto,
  GetMovimientoStockQueryDto,
  MovimientoStockResponseDto,
} from './movimientoStock.dto';

import { TipoMovimiento } from '../../Enum/tipoMovimiento';

@Injectable()
export class MovimientoStockService {
  constructor(
    @InjectRepository(MovimientoStock)
    private readonly movimientoRepo: Repository<MovimientoStock>,

    @InjectRepository(Pieza)
    private readonly piezaRepo: Repository<Pieza>,

    @InjectRepository(Almacen)
    private readonly almacenRepo: Repository<Almacen>,

    @InjectRepository(StockPieza)
    private readonly stockRepo: Repository<StockPieza>,

    @InjectRepository(OrdenTrabajo)
    private readonly otRepo: Repository<OrdenTrabajo>,
  ) {}

  /* =========================
     CREATE MOVIMIENTO
  ========================= */
  async create(
    dto: CreateMovimientoStockDto,
  ): Promise<MovimientoStockResponseDto> {
    const pieza = await this.piezaRepo.findOneBy({ id: dto.piezaId });
    if (!pieza) throw new NotFoundException('Pieza no encontrada');

    const almacen = await this.almacenRepo.findOneBy({ id: dto.almacenId });
    if (!almacen) throw new NotFoundException('Almacén no encontrado');

    let ordenTrabajo: OrdenTrabajo | undefined = undefined;

    if (dto.ordenTrabajoId) {
      const ot = await this.otRepo.findOneBy({ id: dto.ordenTrabajoId });
      if (!ot) throw new NotFoundException('Orden de trabajo no encontrada');
      ordenTrabajo = ot;
    }

    /* =========================
     MANEJO DE STOCK
  ========================= */
    let stock = await this.stockRepo.findOne({
      where: {
        pieza: { id: pieza.id },
        almacen: { id: almacen.id },
      },
      relations: ['pieza', 'almacen'],
    });

    if (!stock) {
      if (dto.tipo === TipoMovimiento.SALIDA) {
        throw new BadRequestException(
          'No hay stock disponible para esta pieza',
        );
      }

      stock = this.stockRepo.create({
        pieza,
        almacen,
        cantidad: 0,
        fechaActualizacion: new Date().toISOString().split('T')[0],
      });
    }

    if (dto.tipo === TipoMovimiento.SALIDA) {
      if (stock.cantidad < dto.cantidad) {
        throw new BadRequestException('Stock insuficiente');
      }
      stock.cantidad -= dto.cantidad;
    } else {
      stock.cantidad += dto.cantidad;
    }

    stock.fechaActualizacion = new Date().toISOString().split('T')[0];
    await this.stockRepo.save(stock);

    /* =========================
     CREAR MOVIMIENTO
  ========================= */
    const movimiento = this.movimientoRepo.create({
      pieza,
      almacen,
      cantidad: dto.cantidad,
      tipo: dto.tipo,
      observacion: dto.observacion,
      ...(ordenTrabajo && { ordenTrabajo }),
    });

    const saved = await this.movimientoRepo.save(movimiento);
    return this.toResponseDto(saved);
  }

  /* =========================
     FIND ALL
  ========================= */
  async findAll(
    query: GetMovimientoStockQueryDto,
  ): Promise<MovimientoStockResponseDto[]> {
    const qb = this.movimientoRepo
      .createQueryBuilder('mov')
      .leftJoinAndSelect('mov.pieza', 'pieza')
      .leftJoinAndSelect('mov.almacen', 'almacen')
      .leftJoinAndSelect('mov.ordenTrabajo', 'ot');

    if (query.piezaId) {
      qb.andWhere('pieza.id = :piezaId', { piezaId: query.piezaId });
    }

    if (query.almacenId) {
      qb.andWhere('almacen.id = :almacenId', {
        almacenId: query.almacenId,
      });
    }

    if (query.tipo) {
      qb.andWhere('mov.tipo = :tipo', { tipo: query.tipo });
    }

    const movimientos = await qb.getMany();
    return movimientos.map((m) => this.toResponseDto(m));
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(mov: MovimientoStock): MovimientoStockResponseDto {
    return {
      id: mov.id,
      tipo: mov.tipo,
      cantidad: mov.cantidad,
      fecha: mov.fecha,
      observacion: mov.observacion,

      pieza: {
        id: mov.pieza.id,
        codigo: mov.pieza.codigo,
        nombre: mov.pieza.nombre,
      },

      almacen: {
        id: mov.almacen.id,
        nombre: mov.almacen.nombre,
      },

      ordenTrabajo: mov.ordenTrabajo ? { id: mov.ordenTrabajo.id } : undefined,
    };
  }
}
