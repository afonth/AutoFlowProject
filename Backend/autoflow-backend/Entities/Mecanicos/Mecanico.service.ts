import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Mecanico } from './mecanico.entity';
import {
  CreateMecanicoDto,
  UpdateMecanicoDto,
  GetMecanicoQueryDto,
  MecanicoResponseDto,
} from './mecanico.dto';

@Injectable()
export class MecanicoService {
  constructor(
    @InjectRepository(Mecanico)
    private readonly mecanicoRepo: Repository<Mecanico>,
  ) {}

  /* =========================
       CREATE
    ========================= */
  async create(dto: CreateMecanicoDto): Promise<MecanicoResponseDto> {
    const mecanico = this.mecanicoRepo.create({
      CI: dto.CI,
      nombre: dto.nombre,
      apellido: dto.apellido,
      telefono: dto.telefono,
      email: dto.email,
      categoria: dto.categoria,
      rol: dto.rol,
      taller: { id: dto.tallerId },
    });
    const saved = await this.mecanicoRepo.save(mecanico);
    return this.toResponseDto(saved);
  }

  /* =========================
       GET ALL
    ========================= */
  async findAll(query: GetMecanicoQueryDto): Promise<MecanicoResponseDto[]> {
    const qb = this.mecanicoRepo
      .createQueryBuilder('mecanico')
      .leftJoinAndSelect('mecanico.taller', 'taller')
      .leftJoinAndSelect('mecanico.ordenesTrabajo', 'ordenesTrabajo');

    if (query.CI) {
      qb.andWhere('mecanico.CI LIKE :CI', {
        CI: `%${query.CI}%`,
      });
    }

    if (query.nombre) {
      qb.andWhere('mecanico.nombre LIKE :nombre', {
        nombre: `%${query.nombre}%`,
      });
    }

    if (query.apellido) {
      qb.andWhere('mecanico.apellido LIKE :apellido', {
        apellido: `%${query.apellido}%`,
      });
    }
    if (query.telefono) {
      qb.andWhere('mecanico.telefono LIKE :telefono', {
        telefono: `%${query.telefono}%`,
      });
    }

    if (query.email) {
      qb.andWhere('mecanico.email LIKE :email', {
        email: `%${query.email}%`,
      });
    }

    if (query.rol) {
      qb.andWhere('mecanico.rol LIKE :rol', {
        rol: `%${query.rol}%`,
      });
    }

    if (query.categoria) {
      qb.andWhere('mecanico.categoria LIKE :categoria', {
        categoria: `%${query.categoria}%`,
      });
    }

    const mecanico = await qb.getMany();
    return mecanico.map((c) => this.toResponseDto(c));
  }

  /* =========================
       GET ONE
    ========================= */
  async findOne(id: string): Promise<MecanicoResponseDto> {
    const mecanico = await this.mecanicoRepo.findOne({
      where: { id },
      relations: ['taller', 'ordenesTrabajo'],
    });

    if (!mecanico) throw new NotFoundException('Mecanico no encontrado');

    return this.toResponseDto(mecanico);
  }

  /* =========================
       UPDATE
    ========================= */
  async update(
    id: string,
    dto: UpdateMecanicoDto,
  ): Promise<MecanicoResponseDto> {
    const mecanico = await this.mecanicoRepo.findOneBy({ id });

    if (!mecanico) throw new NotFoundException('Mecanico no encontrado');

    Object.assign(mecanico, dto);
    const saved = await this.mecanicoRepo.save(mecanico);
    return this.toResponseDto(saved);
  }

  /* =========================
       DELETE (opcional)
    ========================= */
  async remove(id: string): Promise<void> {
    const mecanico = await this.mecanicoRepo.findOneBy({ id });

    if (!mecanico) throw new NotFoundException('Mecanico no encontrado');

    await this.mecanicoRepo.remove(mecanico);
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(mecanico: Mecanico): MecanicoResponseDto {
    return {
      id: mecanico.id,
      CI: mecanico.CI,
      nombre: mecanico.nombre,
      apellido: mecanico.apellido,
      telefono: mecanico.telefono,
      email: mecanico.email,
      categoria: mecanico.categoria,
      rol: mecanico.rol,

      taller: mecanico.taller
        ? {
            id: mecanico.taller.id,
            nombre: mecanico.taller.nombre,
            direccion: mecanico.taller.direccion,
            telefono: mecanico.taller.telefono,
            email: mecanico.taller.email,
          }
        : null,

      ordenesTrabajo:
        mecanico.ordenesTrabajo?.map((ot) => ({
          id: ot.id,
          descripcion: ot.descripcion,
          presupuesto: ot.presupuesto,
          estado: ot.estado,
          fechaEntrada: ot.fechaEntrada,
          fechaReserva: ot.fechaReserva,
          fechaEntrega: ot.fechaEntrega,
        })) ?? [],
    };
  }
}
