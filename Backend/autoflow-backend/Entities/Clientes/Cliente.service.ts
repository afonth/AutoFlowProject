import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Taller } from '../Talleres/taller.entity';
import { Cliente } from './cliente.entity';
import {
  CreateClienteDto,
  UpdateClienteDto,
  GetClienteQueryDto,
  ClienteResponseDto,
} from './cliente.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepo: Repository<Cliente>,
    @InjectRepository(Taller)
    private readonly tallerRepo: Repository<Taller>,
  ) {}

  /* =========================
       CREATE
    ========================= */
  async create(dto: CreateClienteDto): Promise<ClienteResponseDto> {
    const cliente = this.clienteRepo.create({
      CI: dto.CI,
      nombre: dto.nombre,
      apellido: dto.apellido,
      telefono: dto.telefono,
      email: dto.email,
    });

    if (dto.tallerId) {
      const taller = await this.tallerRepo.findOneBy({ id: dto.tallerId });
      if (!taller) throw new NotFoundException('Taller no encontrado');
      cliente.taller = taller;
    }

    const saved = await this.clienteRepo.save(cliente);
    return this.toResponseDto(saved);
  }

  /* =========================
       GET ALL
    ========================= */
  async findAll(query: GetClienteQueryDto): Promise<ClienteResponseDto[]> {
    const qb = this.clienteRepo
      .createQueryBuilder('cliente')
      .leftJoinAndSelect('cliente.autos', 'autos')
      .leftJoinAndSelect('cliente.taller', 'taller');

    if (query.CI) {
      qb.andWhere('cliente.CI LIKE :CI', {
        CI: `%${query.CI}%`,
      });
    }

    if (query.nombre) {
      qb.andWhere('cliente.nombre LIKE :nombre', {
        nombre: `%${query.nombre}%`,
      });
    }

    if (query.apellido) {
      qb.andWhere('cliente.apellido LIKE :apellido', {
        apellido: `%${query.apellido}%`,
      });
    }
    if (query.telefono) {
      qb.andWhere('cliente.telefono LIKE :telefono', {
        telefono: `%${query.telefono}%`,
      });
    }

    if (query.email) {
      qb.andWhere('cliente.email LIKE :email', {
        email: `%${query.email}%`,
      });
    }

    const cliente = await qb.getMany();
    return cliente.map((c) => this.toResponseDto(c));
  }

  /* =========================
       GET ONE
    ========================= */
  async findOne(id: string): Promise<ClienteResponseDto> {
    const cliente = await this.clienteRepo.findOne({
      where: { id },
      relations: ['taller', 'autos', 'ordenesTrabajo'],
    });

    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    return this.toResponseDto(cliente);
  }

  /* =========================
       GetAutosByClienteId
    ========================= */
  async getAutosByClienteId(clienteId: string) {
    const cliente = await this.clienteRepo.findOne({
      where: { id: clienteId },
      relations: ['autos'],
    });

    if (!cliente) {
      throw new NotFoundException('Cliente no encontrado');
    }

    return cliente.autos ?? [];
  }

  /* =========================
       UPDATE
    ========================= */
  async update(id: string, dto: UpdateClienteDto): Promise<ClienteResponseDto> {
    const cliente = await this.clienteRepo.findOne({
      where: { id },
      relations: ['taller'],
    });

    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    // campos simples
    if (dto.CI !== undefined) cliente.CI = dto.CI;
    if (dto.nombre !== undefined) cliente.nombre = dto.nombre;
    if (dto.apellido !== undefined) cliente.apellido = dto.apellido;
    if (dto.telefono !== undefined) cliente.telefono = dto.telefono;
    if (dto.email !== undefined) cliente.email = dto.email;

    // 🔥 relación
    if (dto.tallerId !== undefined) {
      const taller = await this.tallerRepo.findOneBy({ id: dto.tallerId });
      if (!taller) throw new NotFoundException('Taller no encontrado');
      cliente.taller = taller;
    }

    const saved = await this.clienteRepo.save(cliente);
    return this.toResponseDto(saved);
  }

  /* =========================
       DELETE (opcional)
    ========================= */
  async remove(id: string): Promise<void> {
    const cliente = await this.clienteRepo.findOneBy({ id });

    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    await this.clienteRepo.remove(cliente);
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(cliente: Cliente): ClienteResponseDto {
    return {
      id: cliente.id,
      CI: cliente.CI,
      nombre: cliente.nombre,
      apellido: cliente.apellido,
      telefono: cliente.telefono,
      email: cliente.email,

      taller: cliente.taller
        ? {
            id: cliente.taller.id,
            nombre: cliente.taller.nombre,
          }
        : null,

      autos:
        cliente.autos?.map((auto) => ({
          id: auto.id,
          marca: auto.marca,
          modelo: auto.modelo,
          anio: auto.anio,
        })) ?? [],

      ordenesTrabajo:
        cliente.ordenesTrabajo?.map((ot) => ({
          id: ot.id,
          descripcion: ot.descripcion,
          presupuesto: ot.presupuesto,
          estado: ot.estado,
        })) ?? [],
    };
  }
}
