import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PresupuestoPieza } from './presupuestoPieza.entity';
import { Presupuesto } from '../Presupuesto/presupuesto.entity';
import { Pieza } from '../Piezas/pieza.entity';

import {
  CreatePresupuestoPiezaDto,
  UpdatePresupuestoPiezaDto,
  GetPresupuestoPiezaQueryDto,
  PresupuestoPiezaResponseDto,
} from './presupuestoPieza.dto';

@Injectable()
export class PresupuestoPiezaService {
  constructor(
    @InjectRepository(PresupuestoPieza)
    private readonly ppRepo: Repository<PresupuestoPieza>,

    @InjectRepository(Presupuesto)
    private readonly presupuestoRepo: Repository<Presupuesto>,

    @InjectRepository(Pieza)
    private readonly piezaRepo: Repository<Pieza>,
  ) {}

  /* =========================
     CREATE
  ========================= */
  async create(
    dto: CreatePresupuestoPiezaDto,
  ): Promise<PresupuestoPiezaResponseDto> {
    const presupuesto = await this.presupuestoRepo.findOneBy({
      id: dto.presupuestoId,
    });
    if (!presupuesto) {
      throw new NotFoundException('Presupuesto no encontrado');
    }

    const pieza = await this.piezaRepo.findOneBy({ id: dto.piezaId });
    if (!pieza) {
      throw new NotFoundException('Pieza no encontrada');
    }

    const exists = await this.ppRepo.findOne({
      where: {
        presupuesto: { id: dto.presupuestoId },
        pieza: { id: dto.piezaId },
      },
    });

    if (exists) {
      throw new BadRequestException(
        'La pieza ya está asociada a este presupuesto',
      );
    }

    const pp = this.ppRepo.create({
      presupuesto,
      pieza,
      cantidad: dto.cantidad,
      precioUnitario: dto.precioUnitario,
    });

    const saved = await this.ppRepo.save(pp);
    return this.toResponseDto(saved);
  }

  /* =========================
     FIND ALL
  ========================= */
  async findAll(
    query: GetPresupuestoPiezaQueryDto,
  ): Promise<PresupuestoPiezaResponseDto[]> {
    const qb = this.ppRepo
      .createQueryBuilder('pp')
      .leftJoinAndSelect('pp.pieza', 'pieza')
      .leftJoinAndSelect('pp.presupuesto', 'presupuesto');

    if (query.presupuestoId) {
      qb.andWhere('presupuesto.id = :presupuestoId', {
        presupuestoId: query.presupuestoId,
      });
    }

    if (query.piezaId) {
      qb.andWhere('pieza.id = :piezaId', {
        piezaId: query.piezaId,
      });
    }

    const items = await qb.getMany();
    return items.map((i) => this.toResponseDto(i));
  }

  /* =========================
     FIND ONE
  ========================= */
  async findOne(id: string): Promise<PresupuestoPiezaResponseDto> {
    const pp = await this.ppRepo.findOne({
      where: { id },
      relations: ['pieza', 'presupuesto'],
    });

    if (!pp) {
      throw new NotFoundException('PresupuestoPieza no encontrado');
    }

    return this.toResponseDto(pp);
  }

  /* =========================
     UPDATE
  ========================= */
  async update(
    id: string,
    dto: UpdatePresupuestoPiezaDto,
  ): Promise<PresupuestoPiezaResponseDto> {
    const pp = await this.ppRepo.findOne({
      where: { id },
      relations: ['pieza', 'presupuesto'],
    });

    if (!pp) {
      throw new NotFoundException('PresupuestoPieza no encontrado');
    }

    Object.assign(pp, dto);

    const saved = await this.ppRepo.save(pp);
    return this.toResponseDto(saved);
  }

  /* =========================
     DELETE
  ========================= */
  async remove(id: string): Promise<void> {
    const pp = await this.ppRepo.findOneBy({ id });

    if (!pp) {
      throw new NotFoundException('PresupuestoPieza no encontrado');
    }

    await this.ppRepo.remove(pp);
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(pp: PresupuestoPieza): PresupuestoPiezaResponseDto {
    return {
      id: pp.id,
      cantidad: pp.cantidad,
      precioUnitario: Number(pp.precioUnitario),
      subtotal: pp.cantidad * Number(pp.precioUnitario),

      pieza: {
        id: pp.pieza.id,
        codigo: pp.pieza.codigo,
        nombre: pp.pieza.nombre,
        marca: pp.pieza.marca,
        descripcion: pp.pieza.descripcion,
        categoria: pp.pieza.categoria,
        precio: Number(pp.pieza.precio),
      },

      presupuesto: {
        id: pp.presupuesto.id,
      },
    };
  }
}
