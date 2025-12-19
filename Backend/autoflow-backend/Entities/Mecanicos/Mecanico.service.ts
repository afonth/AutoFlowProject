import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Mecanico } from './Mecanico.entity';
import {
  CreateMecanicoDto,
  UpdateMecanicoDto,
  GetMecanicoQueryDto,
  MecanicoResponseDto,
} from './Mecanico.dto';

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
      nombre: dto.nombre,
      apellido: dto.apellido,
      telefono: dto.telefono,
      email: dto.email,
      categoria: dto.categoria,
      rol: dto.rol,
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
      nombre: mecanico.nombre,
      apellido: mecanico.apellido,
      telefono: mecanico.telefono,
      email: mecanico.email,
      categoria: mecanico.categoria,
      rol: mecanico.rol,

      taller: {
        id: mecanico.taller.id,
        nombre: mecanico.taller.nombre,
        direccion: mecanico.taller.direccion,
        telefono: mecanico.taller.telefono,
        email: mecanico.taller.email,
      },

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
