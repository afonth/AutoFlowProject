import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Auto } from './auto.entity';
import {
  CreateAutoDto,
  UpdateAutoDto,
  GetAutoQueryDto,
  AutoResponseDto,
} from './auto.dto';
//import { OrdenTrabajo } from 'Entities/OrdenTrabajo/ordenTrabajo.entity';
import { Cliente } from '../Clientes/cliente.entity';

@Injectable()
export class AutoService {
  constructor(
    @InjectRepository(Auto)
    private readonly autoRepo: Repository<Auto>,
    @InjectRepository(Cliente)
    private readonly clienteRepo: Repository<Cliente>,
  ) {}

  /* =========================
       CREATE
    ========================= */
  async create(dto: CreateAutoDto): Promise<AutoResponseDto> {
    const cliente = await this.clienteRepo.findOneBy({ id: dto.clienteId });
    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    const auto = this.autoRepo.create({
      marca: dto.marca,
      matricula: dto.matricula,
      modelo: dto.modelo,
      anio: dto.anio,
      cliente,
    });

    const saved = await this.autoRepo.save(auto);
    return this.toResponseDto(saved);
  }

  /* =========================
       GET ALL
    ========================= */
  async findAll(query: GetAutoQueryDto): Promise<AutoResponseDto[]> {
    const qb = this.autoRepo
      .createQueryBuilder('auto')
      .leftJoinAndSelect('auto.cliente', 'cliente')
      .leftJoinAndSelect('auto.ordenesTrabajo', 'ordenesTrabajo');

    if (query.marca) {
      qb.andWhere('auto.marca LIKE :marca', {
        marca: `%${query.marca}%`,
      });
    }

    if (query.matricula) {
      qb.andWhere('auto.matricula LIKE :matricula', {
        matricula: `%${query.matricula}%`,
      });
    }

    if (query.modelo) {
      qb.andWhere('auto.modelo LIKE :modelo', {
        modelo: `%${query.modelo}%`,
      });
    }

    if (query.anio) {
      qb.andWhere('auto.anio LIKE :anio', {
        anio: `%${query.anio}%`,
      });
    }

    if (query.clienteId) {
      qb.andWhere('cliente.id = :clienteId', {
        clienteId: query.clienteId,
      });
    }

    const autos = await qb.getMany();
    return autos.map((a) => this.toResponseDto(a));
  }

  /* =========================
       GET ONE
    ========================= */
  async findOne(id: string): Promise<AutoResponseDto> {
    const auto = await this.autoRepo.findOne({
      where: { id },
      relations: ['cliente', 'ordenesTrabajo'],
    });

    if (!auto) throw new NotFoundException('Auto no encontrado');

    return this.toResponseDto(auto);
  }

  /* =========================
       UPDATE
    ========================= */
  async update(id: string, dto: UpdateAutoDto): Promise<AutoResponseDto> {
    const auto = await this.autoRepo.findOne({
      where: { id },
      relations: ['cliente'],
    });

    if (!auto) throw new NotFoundException('Auto no encontrado');

    if (dto.clienteId) {
      const cliente = await this.clienteRepo.findOneBy({ id: dto.clienteId });
      if (!cliente) throw new NotFoundException('Cliente no encontrado');
      auto.cliente = cliente;
    }

    if (dto.marca) auto.marca = dto.marca;
    if (dto.matricula) auto.matricula = dto.matricula;
    if (dto.modelo) auto.modelo = dto.modelo;
    if (dto.anio) auto.anio = dto.anio;

    const saved = await this.autoRepo.save(auto);
    return this.toResponseDto(saved);
  }

  /* =========================
       DELETE (opcional)
    ========================= */
  async remove(id: string): Promise<void> {
    const auto = await this.autoRepo.findOneBy({ id });

    if (!auto) throw new NotFoundException('Auto no encontrado');

    await this.autoRepo.remove(auto);
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(auto: Auto): AutoResponseDto {
    return {
      id: auto.id,
      marca: auto.marca,
      matricula: auto.matricula,
      modelo: auto.modelo,
      anio: auto.anio,

      cliente: {
        id: auto.cliente.id,
        CI: auto.cliente.CI,
        nombre: auto.cliente.nombre,
        apellido: auto.cliente.apellido,
        telefono: auto.cliente.telefono,
        email: auto.cliente.email,
      },

      ordenesTrabajo:
        auto.ordenesTrabajo?.map((ot) => ({
          id: ot.id,
          descripcion: ot.descripcion,
          presupuesto: ot.presupuesto,
          estado: ot.estado,
        })) ?? [],
    };
  }
}
