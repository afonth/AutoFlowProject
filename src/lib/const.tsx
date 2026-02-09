import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  Wrench,
  User,
  Clipboard,
  ToolCaseIcon,
  Car,
  Warehouse,
  Puzzle,
  ArrowLeftRight,
} from 'lucide-react';

export const MenuItems = [
  // ====================
  // OPERACIÓN
  // ====================
  {
    title: 'Órdenes de Trabajo',
    url: '/orden-trabajo',
    icon: Clipboard,
  },
  {
    title: 'Calendario',
    url: '/calendario',
    icon: Calendar,
  },
  {
    title: 'Mecánicos',
    url: '/mecanicos',
    icon: ToolCaseIcon,
  },
  {
    title: 'Autos',
    url: '/autos',
    icon: Car,
  },
  {
    title: 'Clientes',
    url: '/clientes',
    icon: User,
  },

  // ====================
  // INVENTARIO
  // ====================
  {
    title: 'Almacenes',
    url: '/almacenes',
    icon: Warehouse,
  },
  {
    title: 'Catálogo de Piezas',
    url: '/pieza',
    icon: Puzzle,
  },
  {
    title: 'Movimientos de Inventario',
    url: '/inventario/movimientos',
    icon: ArrowLeftRight,
  },

  // ====================
  // CONFIGURACIÓN
  // ====================
  {
    title: 'Taller',
    url: '/taller',
    icon: Wrench,
  },

  // ====================
  // SISTEMA
  // ====================
  {
    title: 'Home',
    url: '/',
    icon: Home,
  },
  {
    title: 'Inbox',
    url: '/inbox',
    icon: Inbox,
  },
  {
    title: 'Buscar',
    url: '/search',
    icon: Search,
  },
  {
    title: 'Configuración',
    url: '/settings',
    icon: Settings,
  },
];

export const ESTADOS_OT = {
  RECIBIDO: 'Recibido',
  DIAGNOSTICADO: 'Diagnosticado',
  EN_REPARACION: 'En reparación',
  ESPERANDO_REPUESTOS: 'Esperando repuestos',
  TERMINADO: 'Terminado',
  ENTREGADO: 'Entregado',
  CANCELADO: 'Cancelado',
} as const;

export type EstadoOT = (typeof ESTADOS_OT)[keyof typeof ESTADOS_OT];
