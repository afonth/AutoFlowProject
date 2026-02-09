import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import * as XLSX from 'xlsx';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pieza } from './pieza.entity';
import {
  CreatePiezaDto,
  UpdatePiezaDto,
  GetPiezaQueryDto,
  PiezaResponseDto,
} from './pieza.dto';

@Injectable()
export class PiezaService {
  constructor(
    @InjectRepository(Pieza)
    private readonly piezaRepo: Repository<Pieza>,
  ) {}

  /* =========================
     CREATE
  ========================= */
  async create(dto: CreatePiezaDto): Promise<PiezaResponseDto> {
    const exists = await this.piezaRepo.findOne({
      where: { codigo: dto.codigo },
    });

    if (exists) {
      throw new BadRequestException('Ya existe una pieza con ese código');
    }

    const pieza = this.piezaRepo.create(dto);
    const saved = await this.piezaRepo.save(pieza);

    return this.toResponseDto(saved);
  }

  /*Normalizacion de strings*/

  private normalizeString(value?: string | null): string | undefined {
    return value && value.trim() !== '' ? value.trim() : undefined;
  }

  /* =========================
     IMPORT FROM EXCEL
  ========================= */
  async importFromExcel(file: Express.Multer.File) {
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<PiezaResponseDto>(sheet);

    if (!rows.length) {
      throw new BadRequestException('El archivo está vacío');
    }

    const piezas: Pieza[] = [];
    const errores: { fila: number; error: string }[] = [];

    for (let i = 0; i < rows.length; i++) {
      const fila = i + 2;
      const row = rows[i];

      if (!row.codigo || !row.nombre || row.precio == null) {
        errores.push({ fila, error: 'Campos obligatorios faltantes' });
        continue;
      }

      const precio = Number(row.precio);
      if (isNaN(precio) || precio < 0) {
        errores.push({ fila, error: 'Precio inválido' });
        continue;
      }

      piezas.push(
        this.piezaRepo.create({
          codigo: String(row.codigo).trim(),
          nombre: String(row.nombre).trim(),
          descripcion: this.normalizeString(row.descripcion),
          marca: this.normalizeString(row.marca),
          categoria: this.normalizeString(row.categoria),
          precio,
        }),
      );
    }

    // Guardado en bloque
    await this.piezaRepo.save(piezas);

    return {
      insertadas: piezas.length,
      errores,
    };
  }

  /* =========================
     FIND ALL
  ========================= */
  async findAll(query: GetPiezaQueryDto): Promise<PiezaResponseDto[]> {
    const qb = this.piezaRepo.createQueryBuilder('pieza');

    if (query.nombre) {
      qb.andWhere('pieza.nombre LIKE :nombre', {
        nombre: `%${query.nombre}%`,
      });
    }

    if (query.codigo) {
      qb.andWhere('pieza.codigo LIKE :codigo', {
        codigo: `%${query.codigo}%`,
      });
    }

    if (query.marca) {
      qb.andWhere('pieza.marca LIKE :marca', {
        marca: `%${query.marca}%`,
      });
    }

    if (query.categoria) {
      qb.andWhere('pieza.categoria LIKE :categoria', {
        categoria: `%${query.categoria}%`,
      });
    }

    const piezas = await qb.getMany();
    return piezas.map((p) => this.toResponseDto(p));
  }

  /* =========================
     FIND ONE
  ========================= */
  async findOne(id: string): Promise<PiezaResponseDto> {
    const pieza = await this.piezaRepo.findOne({
      where: { id },
    });

    if (!pieza) {
      throw new NotFoundException('Pieza no encontrada');
    }

    return this.toResponseDto(pieza);
  }

  /* =========================
     UPDATE
  ========================= */
  async update(id: string, dto: UpdatePiezaDto): Promise<PiezaResponseDto> {
    const pieza = await this.piezaRepo.findOne({ where: { id } });

    if (!pieza) {
      throw new NotFoundException('Pieza no encontrada');
    }

    Object.assign(pieza, dto);

    const saved = await this.piezaRepo.save(pieza);
    return this.toResponseDto(saved);
  }

  /* =========================
     DELETE
  ========================= */
  async remove(id: string): Promise<void> {
    const pieza = await this.piezaRepo.findOne({
      where: { id },
      relations: ['stocks'],
    });

    if (!pieza) {
      throw new NotFoundException('Pieza no encontrada');
    }

    if (pieza.stocks?.length > 0) {
      throw new BadRequestException(
        'No se puede eliminar una pieza con stock asociado',
      );
    }

    await this.piezaRepo.remove(pieza);
  }

  /* =========================
       MAPPER
    ========================= */
  private toResponseDto(pieza: Pieza): PiezaResponseDto {
    return {
      id: pieza.id,
      codigo: pieza.codigo,
      nombre: pieza.nombre,
      descripcion: pieza.descripcion,
      marca: pieza.marca,
      categoria: pieza.categoria,
      precio: Number(pieza.precio),
    };
  }
}
