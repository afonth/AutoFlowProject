import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Almacen } from './almacen.entity';
import { Taller } from 'Entities/Talleres/taller.entity';
import { StockPieza } from 'Entities/StockPiezas/stockPiezas.entity';
import {
  CreateAlmacenDto,
  UpdateAlmacenDto,
  GetAlmacenQueryDto,
  AlmacenResponseDto,
} from './almacen.dto';

@Injectable()
export class AlmacenService {
  constructor(
    @InjectRepository(Almacen)
    private readonly almacenRepo: Repository<Almacen>,

    @InjectRepository(Taller)
    private readonly tallerRepo: Repository<Taller>,

    @InjectRepository(StockPieza)
    private readonly stockRepo: Repository<StockPieza>,
  ) {}

  /* =========================
     CREATE
  ========================= */
  async create(dto: CreateAlmacenDto): Promise<AlmacenResponseDto> {
    const taller = await this.tallerRepo.findOneBy({ id: dto.tallerId });
    if (!taller) throw new NotFoundException('Taller no encontrado');

    const almacen = this.almacenRepo.create({
      nombre: dto.nombre,
      ubicacion: dto.ubicacion,
      taller,
    });

    const saved = await this.almacenRepo.save(almacen);
    return this.toResponseDto(saved);
  }

  /* =========================
     FIND ALL
  ========================= */
  async findAll(query: GetAlmacenQueryDto): Promise<AlmacenResponseDto[]> {
    const qb = this.almacenRepo
      .createQueryBuilder('almacen')
      .leftJoinAndSelect('almacen.taller', 'taller')
      .leftJoinAndSelect('almacen.stock', 'stock');

    if (query.nombre) {
      qb.andWhere('almacen.nombre LIKE :nombre', {
        nombre: `%${query.nombre}%`,
      });
    }

    if (query.ubicacion) {
      qb.andWhere('almacen.ubicacion LIKE :ubicacion', {
        ubicacion: `%${query.ubicacion}%`,
      });
    }

    if (query.tallerId) {
      qb.andWhere('taller.id = :tallerId', {
        tallerId: query.tallerId,
      });
    }

    const almacenes = await qb.getMany();
    return almacenes.map((a) => this.toResponseDto(a));
  }

  /* =========================
     FIND BY TALLER
  ========================= */
  async findByTaller(tallerId: string): Promise<AlmacenResponseDto[]> {
    const taller = await this.tallerRepo.findOneBy({ id: tallerId });
    if (!taller) throw new NotFoundException('Taller no encontrado');

    const almacenes = await this.almacenRepo.find({
      where: { taller: { id: tallerId } },
      relations: ['taller'],
    });

    return almacenes.map((a) => this.toResponseDto(a));
  }

  /* =========================
     FIND ONE
  ========================= */
  async findOne(id: string): Promise<AlmacenResponseDto> {
    const almacen = await this.almacenRepo.findOne({
      where: { id },
      relations: ['taller', 'stock', 'stock.pieza'],
    });

    if (!almacen) throw new NotFoundException('Almacén no encontrado');

    return this.toResponseDto(almacen);
  }

  /* =========================
     UPDATE
  ========================= */
  async update(id: string, dto: UpdateAlmacenDto): Promise<AlmacenResponseDto> {
    const almacen = await this.almacenRepo.findOne({
      where: { id },
      relations: ['taller', 'stock', 'stock.pieza'],
    });

    if (!almacen) {
      throw new NotFoundException('Almacén no encontrado');
    }

    // 🔒 Regla de negocio: no cambiar taller si tiene stock
    if (dto.tallerId && dto.tallerId !== almacen.taller.id) {
      if (almacen.stock.length > 0) {
        throw new BadRequestException(
          'No se puede cambiar el taller de un almacén con stock',
        );
      }

      const nuevoTaller = await this.tallerRepo.findOne({
        where: { id: dto.tallerId },
      });

      if (!nuevoTaller) {
        throw new NotFoundException('El taller no existe');
      }

      almacen.taller = nuevoTaller;
    }

    if (dto.nombre !== undefined) {
      almacen.nombre = dto.nombre;
    }

    if (dto.ubicacion !== undefined) {
      almacen.ubicacion = dto.ubicacion;
    }

    const saved = await this.almacenRepo.save(almacen);
    return this.toResponseDto(saved);
  }

  /* =========================
     DELETE
  ========================= */
  async remove(id: string): Promise<void> {
    const almacen = await this.almacenRepo.findOne({
      where: { id },
      relations: {
        stock: true,
      },
    });

    if (!almacen) {
      throw new NotFoundException('Almacén no encontrado');
    }

    if (almacen.stock.length > 0) {
      throw new BadRequestException(
        'No se puede eliminar un almacén con stock',
      );
    }

    await this.almacenRepo.remove(almacen);
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(almacen: Almacen): AlmacenResponseDto {
    return {
      id: almacen.id,
      nombre: almacen.nombre,
      ubicacion: almacen.ubicacion,

      taller: {
        id: almacen.taller.id,
        nombre: almacen.taller.nombre,
      },

      stock:
        almacen.stock?.map((sp) => ({
          id: sp.id,
          piezaId: sp.pieza.id,
          nombrePieza: sp.pieza.nombre,
          cantidad: sp.cantidad,
        })) ?? [],
    };
  }
}
