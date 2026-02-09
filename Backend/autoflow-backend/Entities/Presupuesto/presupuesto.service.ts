import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';

import { Presupuesto } from './presupuesto.entity';
import { OrdenTrabajo } from '../OrdenTrabajo/ordenTrabajo.entity';

import {
  CreatePresupuestoDto,
  UpdatePresupuestoDto,
  GetPresupuestoQueryDto,
  PresupuestoResponseDto,
} from './presupuesto.dto';

import { EstadoPresupuesto } from 'Enum/estadoPresupuesto';
import { TipoMovimiento } from 'Enum/tipoMovimiento';
import { MovimientoStock } from 'Entities/MovimientoStock/movimientoStock.entity';
import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import { Almacen } from 'Entities/Almacen/almacen.entity';

@Injectable()
export class PresupuestoService {
  constructor(
    @InjectRepository(Presupuesto)
    private readonly presupuestoRepo: Repository<Presupuesto>,

    @InjectRepository(MovimientoStock)
    private readonly movimientoRepo: Repository<MovimientoStock>,

    @InjectRepository(StockPieza)
    private readonly stockPiezaRepo: Repository<StockPieza>,

    @InjectRepository(OrdenTrabajo)
    private readonly otRepo: Repository<OrdenTrabajo>,

    @InjectRepository(Almacen)
    private readonly almacenRepo: Repository<Almacen>,

    private readonly dataSource: DataSource,
  ) {}

  /* =========================
     CREATE
  ========================= */
  async create(dto: CreatePresupuestoDto): Promise<PresupuestoResponseDto> {
    const ordenTrabajo = await this.otRepo.findOneBy({
      id: dto.ordenTrabajoId,
    });

    if (!ordenTrabajo) {
      throw new NotFoundException('Orden de trabajo no encontrada');
    }

    const exists = await this.presupuestoRepo.findOne({
      where: { ordenTrabajo: { id: dto.ordenTrabajoId } },
    });

    if (exists) {
      throw new BadRequestException(
        'La orden de trabajo ya tiene un presupuesto',
      );
    }

    const presupuesto = this.presupuestoRepo.create({
      ordenTrabajo,
      estado: EstadoPresupuesto.PENDIENTE,
      piezas: [],
    });

    const saved = await this.presupuestoRepo.save(presupuesto);
    return this.toResponseDto(saved);
  }

  /* =========================
     FIND ALL
  ========================= */
  async findAll(
    query: GetPresupuestoQueryDto,
  ): Promise<PresupuestoResponseDto[]> {
    const qb = this.presupuestoRepo
      .createQueryBuilder('presupuesto')
      .leftJoinAndSelect('presupuesto.ordenTrabajo', 'ot')
      .leftJoinAndSelect('presupuesto.piezas', 'pp')
      .leftJoinAndSelect('pp.pieza', 'pieza');

    if (query.ordenTrabajoId) {
      qb.andWhere('ot.id = :ordenTrabajoId', {
        ordenTrabajoId: query.ordenTrabajoId,
      });
    }

    if (query.estado) {
      qb.andWhere('presupuesto.estado = :estado', {
        estado: query.estado,
      });
    }

    const presupuestos = await qb.getMany();
    return presupuestos.map((p) => this.toResponseDto(p));
  }

  /* =========================
     FIND ONE
  ========================= */
  async findOne(id: string): Promise<PresupuestoResponseDto> {
    const presupuesto = await this.presupuestoRepo.findOne({
      where: { id },
      relations: ['ordenTrabajo', 'piezas', 'piezas.pieza'],
    });

    if (!presupuesto) {
      throw new NotFoundException('Presupuesto no encontrado');
    }

    return this.toResponseDto(presupuesto);
  }

  /* =========================
     UPDATE
  ========================= */
  async update(
    id: string,
    dto: UpdatePresupuestoDto,
  ): Promise<PresupuestoResponseDto> {
    const presupuesto = await this.presupuestoRepo.findOne({
      where: { id },
      relations: ['ordenTrabajo', 'piezas'],
    });

    if (!presupuesto) {
      throw new NotFoundException('Presupuesto no encontrado');
    }

    if (
      presupuesto.estado === EstadoPresupuesto.ACEPTADO &&
      dto.estado &&
      dto.estado !== EstadoPresupuesto.ACEPTADO
    ) {
      throw new BadRequestException(
        'No se puede modificar un presupuesto aceptado',
      );
    }

    Object.assign(presupuesto, dto);

    const saved = await this.presupuestoRepo.save(presupuesto);
    return this.toResponseDto(saved);
  }

  /* =========================
     APROBAR PRESUPUESTO
  ========================= */

  async aprobarPresupuesto(presupuestoId: string): Promise<Presupuesto> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      /* =========================
       1. OBTENER PRESUPUESTO
    ========================= */
      const presupuesto = await queryRunner.manager.findOne(Presupuesto, {
        where: { id: presupuestoId },
        relations: [
          'ordenTrabajo',
          'ordenTrabajo.taller',
          'piezas',
          'piezas.pieza',
        ],
      });

      if (!presupuesto) {
        throw new NotFoundException('Presupuesto no encontrado');
      }

      if (presupuesto.estado === EstadoPresupuesto.ACEPTADO) {
        throw new BadRequestException('El presupuesto ya está aprobado');
      }

      const taller = presupuesto.ordenTrabajo?.taller;
      if (!taller) {
        throw new BadRequestException(
          'La orden de trabajo no tiene taller asociado',
        );
      }

      /* =========================
       2. OBTENER ALMACENES
    ========================= */
      const almacenes = await queryRunner.manager.find(Almacen, {
        where: {
          taller: { id: taller.id },
        },
      });

      if (almacenes.length === 0) {
        throw new BadRequestException('El taller no tiene almacenes asociados');
      }

      const almacenIds = almacenes.map((a) => a.id);

      /* =========================
       3. VALIDAR Y DESCONTAR STOCK
    ========================= */
      for (const item of presupuesto.piezas) {
        let restante = item.cantidad;

        const stocks = await queryRunner.manager.find(StockPieza, {
          where: {
            pieza: { id: item.pieza.id },
            almacen: { id: In(almacenIds) },
          },
          relations: ['almacen', 'pieza'],
          order: {
            cantidad: 'DESC', // opcional
          },
        });

        if (stocks.length === 0) {
          throw new BadRequestException(
            `No hay stock disponible para la pieza ${item.pieza.nombre}`,
          );
        }

        for (const stock of stocks) {
          if (restante <= 0) break;
          if (stock.cantidad <= 0) continue;

          const descontar = Math.min(stock.cantidad, restante);

          stock.cantidad -= descontar;
          restante -= descontar;

          await queryRunner.manager.save(stock);

          const movimiento = queryRunner.manager.create(MovimientoStock, {
            pieza: stock.pieza,
            almacen: stock.almacen,
            cantidad: descontar,
            tipo: TipoMovimiento.SALIDA,
            ordenTrabajo: presupuesto.ordenTrabajo,
            observacion: `Consumo por presupuesto ${presupuesto.id}`,
          });

          await queryRunner.manager.save(movimiento);
        }

        if (restante > 0) {
          throw new BadRequestException(
            `Stock insuficiente para la pieza ${item.pieza.nombre}`,
          );
        }
      }

      /* =========================
       4. APROBAR PRESUPUESTO
    ========================= */
      presupuesto.estado = EstadoPresupuesto.ACEPTADO;
      await queryRunner.manager.save(presupuesto);

      await queryRunner.commitTransaction();
      return presupuesto;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async cancelarPresupuesto(id: string) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const presupuesto = await queryRunner.manager.findOne(Presupuesto, {
        where: { id },
        relations: ['ordenTrabajo', 'ordenTrabajo.movimientosStock'],
      });

      if (!presupuesto) {
        throw new NotFoundException('Presupuesto no encontrado');
      }

      if (presupuesto.estado !== EstadoPresupuesto.ACEPTADO) {
        throw new BadRequestException(
          'Solo se puede cancelar un presupuesto aceptado',
        );
      }

      const movimiento = presupuesto.ordenTrabajo.movimientosStock ?? [];

      const movimientosSalida = movimiento.filter(
        (m) => m.tipo === TipoMovimiento.SALIDA,
      );

      for (const mov of movimientosSalida) {
        // 1️⃣ Buscar stock existente
        const stock = await queryRunner.manager.findOne(StockPieza, {
          where: {
            pieza: { id: mov.pieza.id },
            almacen: { id: mov.almacen.id },
          },
          relations: ['pieza', 'almacen'],
        });

        if (!stock) {
          throw new BadRequestException(
            'Stock inconsistente al cancelar presupuesto',
          );
        }

        // 2️⃣ Devolver stock
        stock.cantidad += mov.cantidad;
        stock.fechaActualizacion = new Date().toISOString().split('T')[0];
        await queryRunner.manager.save(stock);

        // 3️⃣ Registrar movimiento de ENTRADA
        const movimientoEntrada = queryRunner.manager.create(MovimientoStock, {
          pieza: mov.pieza,
          almacen: mov.almacen,
          cantidad: mov.cantidad,
          tipo: TipoMovimiento.ENTRADA,
          ordenTrabajo: presupuesto.ordenTrabajo,
          observacion: `Devolución por cancelación de presupuesto ${presupuesto.id}`,
        });

        await queryRunner.manager.save(movimientoEntrada);
      }

      // 4️⃣ Cambiar estado
      presupuesto.estado = EstadoPresupuesto.CANCELADO;
      await queryRunner.manager.save(presupuesto);

      await queryRunner.commitTransaction();
      return {
        message: 'Presupuesto cancelado y stock devuelto correctamente',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /* =========================
     DELETE
  ========================= */
  async remove(id: string): Promise<void> {
    const presupuesto = await this.presupuestoRepo.findOne({
      where: { id },
      relations: ['piezas'],
    });

    if (!presupuesto) {
      throw new NotFoundException('Presupuesto no encontrado');
    }

    if (presupuesto.estado === EstadoPresupuesto.ACEPTADO) {
      throw new BadRequestException(
        'No se puede eliminar un presupuesto aceptado',
      );
    }

    await this.presupuestoRepo.remove(presupuesto);
  }
  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(presupuesto: Presupuesto): PresupuestoResponseDto {
    const piezas =
      presupuesto.piezas?.map((pp) => ({
        id: pp.id,
        cantidad: pp.cantidad,
        precioUnitario: Number(pp.precioUnitario),
        subtotal: pp.cantidad * Number(pp.precioUnitario),
        pieza: {
          id: pp.pieza.id,
          codigo: pp.pieza.codigo,
          nombre: pp.pieza.nombre,
        },
      })) ?? [];

    const total = piezas.reduce((acc, p) => acc + p.subtotal, 0);

    return {
      id: presupuesto.id,
      estado: presupuesto.estado,

      ordenTrabajo: {
        id: presupuesto.ordenTrabajo.id,
      },

      piezas,
      total,
    };
  }
}
