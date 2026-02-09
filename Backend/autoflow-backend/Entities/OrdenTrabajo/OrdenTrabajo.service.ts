import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OrdenTrabajo } from './ordenTrabajo.entity';
import { Cliente } from '../Clientes/cliente.entity';
import { Auto } from '../Autos/auto.entity';
import { Mecanico } from '../Mecanicos/mecanico.entity';
import { Taller } from '../Talleres/taller.entity';
import { MovimientoStock } from '../MovimientoStock/movimientoStock.entity';
//import { Pieza } from "../Piezas/Pieza.entity";
import {
  CreateOrdenTrabajoDto,
  UpdateOrdenTrabajoDto,
  GetOrdenTrabajoQueryDto,
  OrdenTrabajoResponseDto,
} from './ordenTrabajo.dto';
import { EstadoOrdenTrabajo } from '../../Enum/estados';

@Injectable()
export class OrdenesTrabajoService {
  constructor(
    @InjectRepository(OrdenTrabajo)
    private readonly ordenRepo: Repository<OrdenTrabajo>,

    @InjectRepository(MovimientoStock)
    private readonly movimientoStockRepo: Repository<MovimientoStock>,

    @InjectRepository(Cliente)
    private readonly clienteRepo: Repository<Cliente>,

    @InjectRepository(Auto)
    private readonly autoRepo: Repository<Auto>,

    @InjectRepository(Mecanico)
    private readonly mecanicoRepo: Repository<Mecanico>,

    @InjectRepository(Taller)
    private readonly tallerRepo: Repository<Taller>,

    //@InjectRepository(Pieza)
    //private readonly piezaRepo: Repository<Pieza>,
  ) {}

  /* =========================
     CREATE
  ========================= */

  async create(dto: CreateOrdenTrabajoDto): Promise<OrdenTrabajoResponseDto> {
    const taller = await this.tallerRepo.findOneBy({ id: dto.tallerId });
    if (!taller) throw new NotFoundException('Taller no encontrado');

    const cliente = await this.clienteRepo.findOneBy({ id: dto.clienteId });
    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    const auto = await this.autoRepo.findOneBy({ id: dto.autoId });
    if (!auto) throw new NotFoundException('Auto no encontrado');

    const mecanico = await this.mecanicoRepo.findOne({
      where: { id: dto.mecanicoId },
      relations: ['taller'],
    });

    if (!mecanico) throw new NotFoundException('Mecánico no encontrado');

    if (mecanico.taller.id !== taller.id) {
      throw new BadRequestException('El mecánico no pertenece al taller');
    }

    //const piezas = dto.piezasIds?.length
    // ? await this.piezaRepo.findByIds(dto.piezasIds)
    //: [];

    const orden = this.ordenRepo.create({
      taller,
      cliente,
      auto,
      mecanico,
      descripcion: dto.descripcion,
      presupuesto: dto.presupuesto,
      fechaReserva: dto.fechaReserva ? new Date(dto.fechaReserva) : undefined,
      fechaEntrada: new Date(),
      fechaEntrega: undefined,
      estado: EstadoOrdenTrabajo.RECIBIDO,
    } as Partial<OrdenTrabajo>);

    const saved = await this.ordenRepo.save(orden);
    return this.toResponseDto(saved);
  }

  /* =========================
     GET ALL
  ========================= */

  async findAll(
    query: GetOrdenTrabajoQueryDto,
  ): Promise<OrdenTrabajoResponseDto[]> {
    const qb = this.ordenRepo
      .createQueryBuilder('orden')
      .leftJoinAndSelect('orden.cliente', 'cliente')
      .leftJoinAndSelect('orden.auto', 'auto')
      .leftJoinAndSelect('orden.mecanico', 'mecanico')
      .leftJoinAndSelect('orden.movimientosStock', 'movimientosStock')
      .leftJoinAndSelect('movimientosStock.pieza', 'pieza');

    if (query.estado) {
      qb.andWhere('orden.estado = :estado', { estado: query.estado });
    }

    if (query.mecanicoId) {
      qb.andWhere('mecanico.id = :mecanicoId', {
        mecanicoId: query.mecanicoId,
      });
    }

    if (query.clienteId) {
      qb.andWhere('cliente.id = :clienteId', {
        clienteId: query.clienteId,
      });
    }

    if (query.tallerId) {
      qb.andWhere('orden.tallerId = :tallerId', {
        tallerId: query.tallerId,
      });
    }

    const ordenes = await qb.getMany();
    return ordenes.map((o) => this.toResponseDto(o));
  }

  /* =========================
     GET ONE
  ========================= */

  async findOne(id: string): Promise<OrdenTrabajoResponseDto> {
    const orden = await this.ordenRepo.findOne({
      where: { id },
      relations: [
        'cliente',
        'auto',
        'mecanico',
        'movimientosStock',
        'movimientosStock.pieza',
      ],
    });

    if (!orden) throw new NotFoundException('Orden de trabajo no encontrada');

    return this.toResponseDto(orden);
  }

  /* =========================
     UPDATE
  ========================= */

  async update(
    id: string,
    dto: UpdateOrdenTrabajoDto,
  ): Promise<OrdenTrabajoResponseDto> {
    const orden = await this.ordenRepo.findOne({
      where: { id },
      relations: ['mecanico'],
    });

    if (!orden) throw new NotFoundException('Orden de trabajo no encontrada');

    if (dto.mecanicoId) {
      const mecanico = await this.mecanicoRepo.findOneBy({
        id: dto.mecanicoId,
      });

      if (!mecanico) throw new NotFoundException('Mecánico no encontrado');

      orden.mecanico = mecanico;
    }

    if (dto.estado) {
      this.validateEstadoTransition(orden.estado, dto.estado);
      orden.estado = dto.estado;

      if (dto.estado === EstadoOrdenTrabajo.ENTREGADO) {
        orden.fechaEntrega = new Date();
      }
    }

    Object.assign(orden, dto);
    const saved = await this.ordenRepo.save(orden);
    return this.toResponseDto(saved);
  }

  /* =========================
     VALIDACIÓN DE ESTADOS
  ========================= */

  private validateEstadoTransition(
    actual: EstadoOrdenTrabajo,
    next: EstadoOrdenTrabajo,
  ) {
    const allowedTransitions = {
      [EstadoOrdenTrabajo.RECIBIDO]: [EstadoOrdenTrabajo.DIAGNOSTICADO],
      [EstadoOrdenTrabajo.DIAGNOSTICADO]: [
        EstadoOrdenTrabajo.EN_REPARACION,
        EstadoOrdenTrabajo.ESPERANDO_REPUESTOS,
      ],
      [EstadoOrdenTrabajo.EN_REPARACION]: [EstadoOrdenTrabajo.TERMINADO],
      [EstadoOrdenTrabajo.TERMINADO]: [EstadoOrdenTrabajo.ENTREGADO],
    };

    if (!allowedTransitions[actual]?.includes(next)) {
      throw new BadRequestException(
        `Transición de estado inválida: ${actual} → ${next}`,
      );
    }
  }

  /* =========================
     MAPPER
  ========================= */

  private toResponseDto(orden: OrdenTrabajo): OrdenTrabajoResponseDto {
    return {
      id: orden.id,
      estado: orden.estado,
      presupuesto: orden.presupuesto,
      descripcion: orden.descripcion,

      cliente: {
        id: orden.cliente.id,
        nombre: orden.cliente.nombre,
        apellido: orden.cliente.apellido,
      },

      auto: {
        id: orden.auto.id,
        marca: orden.auto.marca,
        modelo: orden.auto.modelo,
        anio: orden.auto.anio,
      },

      mecanico: {
        id: orden.mecanico.id,
        nombre: orden.mecanico.nombre,
        apellido: orden.mecanico.apellido,
      },

      movimientosStock:
        orden.movimientosStock?.map((ms) => ({
          id: ms.id,
          cantidad: ms.cantidad,
          tipo: ms.tipo,
          fecha: ms.fecha,
          observacion: ms.observacion,
          pieza: {
            id: ms.pieza.id,
            nombre: ms.pieza.nombre,
            codigo: ms.pieza.codigo,
          },
        })) ?? [],
    };
  }
}
