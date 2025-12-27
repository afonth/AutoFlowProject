import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Taller } from './taller.entity';
import {
  CreateTallerDto,
  UpdateTallerDto,
  GetTallerQueryDto,
  TallerResponseDto,
} from './taller.dto';

@Injectable()
export class TallerService {
  constructor(
    @InjectRepository(Taller)
    private readonly tallerRepo: Repository<Taller>,
  ) {}

  /* =========================
     CREATE
  ========================= */
  async create(dto: CreateTallerDto): Promise<TallerResponseDto> {
    const taller = this.tallerRepo.create({
      nombre: dto.nombre,
      direccion: dto.direccion,
      telefono: dto.telefono,
      email: dto.email,
    });
    const saved = await this.tallerRepo.save(taller);

    const fullTaller = await this.tallerRepo.findOne({
      where: { id: saved.id },
      relations: ['mecanicos', 'clientes', 'ordenesTrabajo'],
    });
    if (!fullTaller) {
      throw new NotFoundException('Taller creado pero no encontrado');
    }

    return this.toResponseDto(fullTaller);
  }

  /* =========================
     GET ALL
  ========================= */
  async findAll(query: GetTallerQueryDto): Promise<TallerResponseDto[]> {
    const qb = this.tallerRepo
      .createQueryBuilder('taller')
      .leftJoinAndSelect('taller.mecanicos', 'mecanicos')
      .leftJoinAndSelect('taller.clientes', 'clientes')
      .leftJoinAndSelect('taller.ordenesTrabajo', 'ordenesTrabajo');

    if (query.nombre) {
      qb.andWhere('taller.nombre LIKE :nombre', {
        nombre: `%${query.nombre}%`,
      });
    }

    if (query.direccion) {
      qb.andWhere('taller.direccion LIKE :direccion', {
        direccion: `%${query.direccion}%`,
      });
    }

    if (query.telefono) {
      qb.andWhere('taller.telefono LIKE :telefono', {
        telefono: `%${query.telefono}%`,
      });
    }

    if (query.email) {
      qb.andWhere('taller.email LIKE :email', {
        email: `%${query.email}%`,
      });
    }

    const talleres = await qb.getMany();
    return talleres.map((t) => this.toResponseDto(t));
  }

  /* =========================
     GET ONE
  ========================= */
  async findOne(id: string): Promise<TallerResponseDto> {
    const taller = await this.tallerRepo.findOne({
      where: { id },
      relations: ['mecanicos', 'clientes', 'ordenesTrabajo'],
    });

    if (!taller) throw new NotFoundException('Taller no encontrado');

    return this.toResponseDto(taller);
  }

  /* =========================
     UPDATE
  ========================= */
  async update(id: string, dto: UpdateTallerDto): Promise<TallerResponseDto> {
    const taller = await this.tallerRepo.findOneBy({ id });

    if (!taller) throw new NotFoundException('Taller no encontrado');

    Object.assign(taller, dto);
    const saved = await this.tallerRepo.save(taller);
    return this.toResponseDto(saved);
  }

  /* =========================
     DELETE (opcional)
  ========================= */
  async remove(id: string): Promise<void> {
    const taller = await this.tallerRepo.findOneBy({ id });

    if (!taller) throw new NotFoundException('Taller no encontrado');

    await this.tallerRepo.remove(taller);
  }

  /* =========================
     MAPPER
  ========================= */
  private toResponseDto(taller: Taller): TallerResponseDto {
    return {
      id: taller.id,
      nombre: taller.nombre,
      direccion: taller.direccion,
      telefono: taller.telefono,
      email: taller.email,

      mecanicos:
        taller.mecanicos?.map((m) => ({
          id: m.id,
          nombre: m.nombre,
          especialidad: m.categoria ?? '',
        })) ?? [],

      clientes:
        taller.clientes?.map((c) => ({
          id: c.id,
          nombre: `${c.nombre} ${c.apellido ?? ''}`.trim(),
          telefono: c.telefono,
          email: c.email,
        })) ?? [],

      ordenesTrabajo:
        taller.ordenesTrabajo?.map((ot) => ({
          id: ot.id,
          descripcion: ot.descripcion,
          presupuesto: ot.presupuesto,
          estado: ot.estado,
        })) ?? [],
    };
  }
}
