import type { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type Auto = {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  matricula: string;
  cliente: {
    id: string;
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
  } | null;
  ordenTrabajoId?: string;
};

interface AutoColumnsProps {
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onCreateOT: (id: string) => void;
}

export function getAutoColumns({
  onView,
  onEdit,
  onCreateOT,
}: AutoColumnsProps): ColumnDef<Auto>[] {
  return [
    {
      accessorKey: 'marca',
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Marca
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
    },
    {
      accessorKey: 'modelo',
      header: 'Modelo',
    },
    {
      accessorKey: 'anio',
      header: 'Año',
    },
    {
      accessorKey: 'matricula',
      header: 'Matrícula',
    },
    {
      id: 'clienteNombre',
      header: 'Cliente',
      accessorFn: row => (row.cliente ? `${row.cliente.nombre} ${row.cliente.apellido}` : ''),
      cell: ({ row }) => {
        const cliente = row.original.cliente;
        return cliente ? `${cliente.nombre} ${cliente.apellido}` : '—';
      },
    },

    {
      id: 'actions',
      cell: ({ row }) => {
        const auto = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Acciones</DropdownMenuLabel>

              <DropdownMenuItem onClick={() => onView(auto.id)}>Ver detalles</DropdownMenuItem>

              <DropdownMenuItem onClick={() => onEdit(auto.id)}>Modificar auto</DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                disabled={!!auto.ordenTrabajoId}
                onClick={() => onCreateOT(auto.id)}
              >
                {auto.ordenTrabajoId ? 'OT existente' : 'Crear OT'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
