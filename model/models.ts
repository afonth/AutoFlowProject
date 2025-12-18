export type OrdenTrabajo = {
  id: string;
  presupuesto: number;
  fecgaReserva: string;
  fechaEntrada: string;
  fechaEntrega?: string;
  cliente: string;
  piezas: Pieza[];
  estado:
    | 'Recibido'
    | 'Diagnosticado'
    | 'En reparación'
    | 'Esperando repuestos'
    | 'Terminado'
    | 'Entregado';
  descripcion: string;
  auto: Auto;
  mecanico: string;
};

export type Cliente = {
  id: string;
  nombre: string;
  apellido: string;
  telefono: string;
  email: string;
  direccion: string;
  autos: Auto[];
  observaciones?: string;
};

export type Pieza = {
  id: string;
  nombre: string;
  descripcion: string;
  precio?: number;
  stock?: number;
};

export type Mecanico = {
  id: string;
  nombre: string;
  apellido: string;
  categoria: string;
  telefono: string;
  email: string;
  ordenesTrabajo: OrdenTrabajo[];
  rol: 'Mecánico' | 'Jefe de taller' | 'Administrador';
};

export type Auto = {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
};

export type Taller = {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
  mecanicos: Mecanico[];
  clientes: Cliente[];
  ordenesTrabajo: OrdenTrabajo[];
};
